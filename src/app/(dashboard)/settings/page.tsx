'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { PageTransition, ListStagger } from '@/animations/pageTransitions';

export default function SettingsPage() {
  return (
    <PageTransition className="flex flex-col gap-xl">
      <section className="flex flex-col gap-sm">
        <h1 className="font-h1 text-h1 text-primary-container">Settings</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Manage your account and preferences.</p>
      </section>

      <ListStagger className="grid grid-cols-1 gap-lg">
        <Card>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="material-symbols-outlined text-4xl text-outline mb-4">settings</span>
            <h3 className="font-h3 text-h3 text-on-background mb-2">Settings Hub</h3>
            <p className="font-body-md text-on-surface-variant max-w-md">Configure your workspace experience here.</p>
          </div>
        </Card>
      </ListStagger>
    </PageTransition>
  );
}
