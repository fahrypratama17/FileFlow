import { Copy, FolderTree, Workflow } from 'lucide-react';
import { DashboardAction } from '../types/type';

export const dashboardAction: DashboardAction[] = [
  {
    id: 'organizer',
    label: 'Organize files',
    description: 'Give every file a place',
    icon: FolderTree,
    color: 'bg-sage-light'
  },
  {
    id: 'duplicates',
    label: 'Find duplicates',
    description: 'Identify redundant files',
    icon: Copy,
    color: 'bg-custard/40'
  },
  {
    id: 'automation',
    label: 'Create automation',
    description: 'Automate repetitive tasks',
    icon: Workflow,
    color: 'bg-bronze/30'
  } as const
]
