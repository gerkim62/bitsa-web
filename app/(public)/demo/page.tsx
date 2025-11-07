"use client";
import * as React from "react";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

// Test Scenarios
export default function DrawerTestScenarios() {
    const [controlled1, setControlled1] = React.useState(false);
    const [controlled2, setControlled2] = React.useState(false);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>

            <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <h1 className="text-2xl font-bold mb-4">Drawer Back Button Test Scenarios</h1>
                    <p className="text-gray-600 mb-4">
                        Open the browser console to see detailed logs. Test the back button behavior with each scenario.
                    </p>
                </div>

                {/* Scenario 1: Uncontrolled Drawer */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">1. Uncontrolled Drawer</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Drawer manages its own state internally. Back button should close it.
                    </p>
                    <Drawer>
                        <DrawerTrigger asChild>
                            <Button>Open Uncontrolled Drawer</Button>
                        </DrawerTrigger>
                        <DrawerContent>
                            <DrawerHeader>
                                <DrawerTitle>Uncontrolled Drawer</DrawerTitle>
                                <DrawerDescription>
                                    This drawer is uncontrolled. Try:
                                </DrawerDescription>
                            </DrawerHeader>
                            <div className="p-4">
                                <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
                                    <li>Opening and closing with the X button</li>
                                    <li>Opening and closing with the back button</li>
                                    <li>Opening multiple times in a row</li>
                                </ul>
                            </div>
                            <DrawerClose asChild>
                                <Button variant="outline" className="mx-4 mb-4">Close</Button>
                            </DrawerClose>
                        </DrawerContent>
                    </Drawer>
                </div>

                {/* Scenario 2: Controlled Drawer */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">2. Controlled Drawer</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Parent component controls the open state. Back button should still work.
                    </p>
                    <div className="flex gap-4">
                        <Drawer open={controlled1} onOpenChange={setControlled1}>
                            <DrawerTrigger asChild>
                                <Button>Open Controlled Drawer</Button>
                            </DrawerTrigger>
                            <DrawerContent>
                                <DrawerHeader>
                                    <DrawerTitle>Controlled Drawer</DrawerTitle>
                                    <DrawerDescription>
                                        This drawer is controlled by parent state. Current state: <strong>{controlled1 ? 'Open' : 'Closed'}</strong>
                                    </DrawerDescription>
                                </DrawerHeader>
                                <div className="p-4">
                                    <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 mb-4">
                                        <li>State is managed by parent</li>
                                        <li>Back button should work</li>
                                        <li>Check console for state updates</li>
                                    </ul>
                                    <Button
                                        onClick={() => setControlled1(false)}
                                        variant="destructive"
                                    >
                                        Close Programmatically
                                    </Button>
                                </div>
                            </DrawerContent>
                        </Drawer>
                        <Button
                            onClick={() => setControlled1(true)}
                            variant="default"
                        >
                            Open from Outside
                        </Button>
                    </div>
                </div>                {/* Scenario 3: Multiple Drawers */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">3. Multiple Drawers</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Test multiple drawers open at once. Back button should close the most recent one.
                    </p>
                    <div className="flex gap-4">
                        <Drawer open={controlled1} onOpenChange={setControlled1}>
                            <DrawerTrigger asChild>
                                <Button>Open Drawer A</Button>
                            </DrawerTrigger>
                            <DrawerContent>
                                <DrawerHeader>
                                    <DrawerTitle>Drawer A</DrawerTitle>
                                    <DrawerDescription>
                                        First drawer. Try opening Drawer B while this is open.
                                    </DrawerDescription>
                                </DrawerHeader>
                            </DrawerContent>
                        </Drawer>

                        <Drawer open={controlled2} onOpenChange={setControlled2}>
                            <DrawerTrigger asChild>
                                <Button>Open Drawer B</Button>
                            </DrawerTrigger>
                            <DrawerContent>
                                <DrawerHeader>
                                    <DrawerTitle>Drawer B</DrawerTitle>
                                    <DrawerDescription>
                                        Second drawer. Back button should close this first.
                                    </DrawerDescription>
                                </DrawerHeader>
                            </DrawerContent>
                        </Drawer>
                    </div>
                </div>

                {/* Scenario 4: Rapid Open/Close */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">4. Rapid Open/Close</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Test opening and closing quickly. Should not create extra history entries.
                    </p>
                    <Drawer>
                        <DrawerTrigger asChild>
                            <Button>Open for Quick Test</Button>
                        </DrawerTrigger>
                        <DrawerContent>
                            <DrawerHeader>
                                <DrawerTitle>Quick Test Drawer</DrawerTitle>
                                <DrawerDescription>
                                    Close this quickly with X, then try the back button. You should navigate away, not reopen the drawer.
                                </DrawerDescription>
                            </DrawerHeader>
                        </DrawerContent>
                    </Drawer>
                </div>

                {/* Scenario 5: Uncontrolled with Callback */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">5. Uncontrolled with onOpenChange</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Uncontrolled but with callback to track state changes.
                    </p>
                    <Drawer onOpenChange={(open) => console.log('[Parent] Drawer state changed to:', open)}>
                        <DrawerTrigger asChild>
                            <Button>Open with Callback</Button>
                        </DrawerTrigger>
                        <DrawerContent>
                            <DrawerHeader>
                                <DrawerTitle>Callback Tracking</DrawerTitle>
                                <DrawerDescription>
                                    Check the console - parent receives state updates even though drawer is uncontrolled.
                                </DrawerDescription>
                            </DrawerHeader>
                        </DrawerContent>
                    </Drawer>
                </div>

                {/* Instructions */}
                <div className="bg-blue-50 rounded-lg shadow p-6">
                    <h2 className="text-xl font-semibold mb-3">Testing Instructions</h2>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
                        <li>Open browser console (F12) to see detailed logs</li>
                        <li>Test each scenario by opening drawers</li>
                        <li>Try closing with X button vs back button</li>
                        <li>Verify no extra forward history is created</li>
                        <li>Test multiple drawers open simultaneously</li>
                        <li>Check that rapid open/close doesn&apos;t break history</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}