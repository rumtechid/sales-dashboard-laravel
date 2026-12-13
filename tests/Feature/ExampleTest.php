<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * The dashboard page loads and carries its config for the front-end.
     */
    public function test_the_dashboard_returns_a_successful_response(): void
    {
        $this->withoutVite();

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('id="sales-dashboard"', false);
        $response->assertSee('SO-1019');
    }
}
