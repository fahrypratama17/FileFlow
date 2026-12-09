import { ElectronAPI } from '@electron-toolkit/preload'
import { fileflow } from './index';

declare global {
  interface Window {
    electron: ElectronAPI
    api: unknown
    fileflow: typeof fileflow
  }
}
