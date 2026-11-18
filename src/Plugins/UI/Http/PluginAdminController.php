<?php

declare(strict_types=1);

namespace App\Plugins\UI\Http;

use App\Plugins\Contracts\PluginConflict;
use App\Plugins\Contracts\PluginManager;
use App\Plugins\Contracts\PluginMissing;
use App\Plugins\Contracts\PluginView;
use App\Plugins\UI\Form\PluginSwitchType;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Routing\Exception\RouteNotFoundException;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_ADMIN')]
#[Route('/admin/plugins')]
final class PluginAdminController extends AbstractController
{
    public function __construct(private readonly PluginManager $plugins, private readonly FormFactoryInterface $forms)
    {
    }

    #[Route('', name: 'admin_plugins', methods: ['GET'])]
    public function index(): Response
    {
        return $this->screen();
    }

    #[Route('/{id}/{action}', name: 'admin_plugin_switch', methods: ['POST'], requirements: ['id' => '[a-z][a-z0-9]*(?:-[a-z0-9]+)*', 'action' => 'enable|disable'])]
    public function change(string $id, string $action, Request $request): Response
    {
        try {
            $plugin = $this->plugins->get($id);
        } catch (PluginMissing) {
            throw $this->createNotFoundException();
        }
        $form = $this->switchForm($plugin);
        $form->handleRequest($request);
        if (!$form->isSubmitted() || !$form->isValid()) {
            return $this->screen($id, $form, 422);
        }
        $data = $form->getData();
        try {
            if ('enable' === $action) {
                $this->plugins->enable($id, (int) $data['version']);
            } else {
                $this->plugins->disable($id, (int) $data['version']);
            }
        } catch (PluginConflict|\DomainException $error) {
            $form->addError(new FormError($error->getMessage()));

            return $this->screen($id, $form, $error instanceof PluginConflict ? 409 : 422);
        }
        $this->addFlash('success', $plugin->name.('enable' === $action
            ? ' enabled. Its features are now available.'
            : ' disabled. Its content, settings and saved data are kept.'));

        return $this->redirectToRoute('admin_plugins', status: 303);
    }

    private function screen(?string $submittedId = null, ?FormInterface $submitted = null, int $status = 200): Response
    {
        $cards = [];
        foreach ($this->plugins->all() as $plugin) {
            $form = $plugin->id === $submittedId && null !== $submitted ? $submitted : $this->switchForm($plugin);
            $settingsUrl = null;
            if (null !== $plugin->settingsRoute) {
                try {
                    $settingsUrl = $this->generateUrl($plugin->settingsRoute);
                } catch (RouteNotFoundException) {
                    // A broken package link must not hide the plugin controls.
                }
            }
            $cards[] = ['plugin' => $plugin, 'form' => $form->createView(), 'settings_url' => $settingsUrl];
        }

        return $this->render('@plugins/index.html.twig', ['cards' => $cards], new Response(status: $status, headers: ['Cache-Control' => 'private, no-store']));
    }

    private function switchForm(PluginView $plugin): FormInterface
    {
        return $this->forms->createNamed('plugin_switch_'.$plugin->id, PluginSwitchType::class, ['version' => $plugin->version], [
            'action' => $this->generateUrl('admin_plugin_switch', ['id' => $plugin->id, 'action' => $plugin->enabled ? 'disable' : 'enable']),
            'csrf_token_id' => 'plugin_switch_'.$plugin->id,
        ]);
    }
}
