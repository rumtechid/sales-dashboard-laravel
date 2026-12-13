<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class DashboardController extends Controller
{
    /**
     * Show the sales dashboard.
     *
     * The orders below are sample data. Swap them for a query on your own
     * Order model, keeping the same keys, and the dashboard will use them.
     */
    public function __invoke(): View
    {
        $orders = [
            ['id' => 'SO-1019', 'date' => 'Nov 18, 2026', 'name' => 'Emma Thompson', 'ch' => 'Online',    'units' => 1,  'total' => 24.90,  'ful' => 'Processing', 'pay' => 'Unpaid'],
            ['id' => 'SO-1018', 'date' => 'Nov 18, 2026', 'name' => 'Ethan Brooks',  'ch' => 'Wholesale', 'units' => 3,  'total' => 36.70,  'ful' => 'Draft',      'pay' => 'Draft'],
            ['id' => 'SO-1017', 'date' => 'Nov 17, 2026', 'name' => 'Mia Nguyen',    'ch' => 'Online',    'units' => 2,  'total' => 49.80,  'ful' => 'Cancelled',  'pay' => 'Cancelled'],
            ['id' => 'SO-1016', 'date' => 'Nov 16, 2026', 'name' => 'Lucas Garcia',  'ch' => 'In store',  'units' => 2,  'total' => 46.80,  'ful' => 'Processing', 'pay' => 'Paid'],
            ['id' => 'SO-1015', 'date' => 'Nov 16, 2026', 'name' => 'Ava Morgan',    'ch' => 'Online',    'units' => 3,  'total' => 59.70,  'ful' => 'Processing', 'pay' => 'Unpaid'],
            ['id' => 'SO-1014', 'date' => 'Nov 15, 2026', 'name' => 'Noah Carter',   'ch' => 'In store',  'units' => 2,  'total' => 46.80,  'ful' => 'Shipped',    'pay' => 'Partial'],
            ['id' => 'SO-1013', 'date' => 'Nov 15, 2026', 'name' => 'Olivia Reed',   'ch' => 'Online',    'units' => 1,  'total' => 24.90,  'ful' => 'Completed',  'pay' => 'Paid'],
            ['id' => 'SO-1012', 'date' => 'Nov 14, 2026', 'name' => 'Liam Patel',    'ch' => 'Wholesale', 'units' => 12, 'total' => 298.80, 'ful' => 'Shipped',    'pay' => 'Paid'],
            ['id' => 'SO-1011', 'date' => 'Nov 14, 2026', 'name' => 'Sofia Rossi',   'ch' => 'Online',    'units' => 2,  'total' => 49.80,  'ful' => 'Completed',  'pay' => 'Paid'],
            ['id' => 'SO-1010', 'date' => 'Nov 13, 2026', 'name' => 'James Kim',     'ch' => 'In store',  'units' => 1,  'total' => 19.90,  'ful' => 'Completed',  'pay' => 'Refunded'],
        ];

        $store = config('app.name');
        if (! $store || $store === 'Laravel') {
            $store = 'Northbrew Coffee';
        }

        return view('dashboard', [
            'config' => [
                'orders' => $orders,
                'store' => $store,
                'user' => ['name' => 'Drake Lu', 'email' => 'drake.lu@example.com'],
                'startOnLogin' => true,
            ],
        ]);
    }
}
