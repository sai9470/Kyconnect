import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { children: 'Primary', variant: 'primary' } };
export const Outline: Story = { args: { children: 'Outline', variant: 'outline' } };
export const Loading: Story = { args: { children: 'Saving', loading: true } };
