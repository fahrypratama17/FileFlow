import { FileItem, StorageCategory } from '../types/type'

const colors = ['#a3a380', '#d6ce93', '#d8a48f', '#bb8588', '#8d967d', '#c1b8a3', '#efebce']

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'

  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB']

  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)

  return `${(bytes / 1024 ** index).toFixed(2)} ${units[index]}`
}

export const getStorageCategory = (files: FileItem[]): StorageCategory[] => {
  const categories = new Map<string, { size: number; count: number }>()

  files.forEach((file) => {
    const current = categories.get(file.category) ?? { size: 0, count: 0 }

    categories.set(file.category, {
      size: current.size + file.size,
      count: current.count + 1
    })
  })

  return Array.from(categories.entries())
    .sort((a, b) => b[1].size - a[1].size)
    .map(([name, value], index) => ({
      name,
      size: value.size,
      count: value.count,
      color: colors[index % colors.length]
    }))
}
