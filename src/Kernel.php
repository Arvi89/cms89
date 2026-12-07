<?php

namespace App;

use Symfony\Bundle\FrameworkBundle\Kernel\MicroKernelTrait;
use Symfony\Component\HttpKernel\Kernel as BaseKernel;

class Kernel extends BaseKernel
{
    use MicroKernelTrait;

    /**
     * Tests that boot without debug (to see production error pages) get their own cache:
     * a non-debug container is never rebuilt, so sharing the debug one would go stale.
     */
    public function getCacheDir(): string
    {
        return parent::getCacheDir().('test' === $this->environment && !$this->debug ? '_production' : '');
    }

    /**
     * @return list<string> An array of allowed values for APP_ENV
     */
    private function getAllowedEnvs(): array
    {
        return ['prod', 'dev', 'test'];
    }
}
