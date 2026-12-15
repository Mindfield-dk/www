export interface Demo {
  name: string
  url: string
  description: string
  tags?: string[]
  // Public GitHub repository, shown as a secondary "Source" link
  repo?: string
  // A page on this site with desktop downloads, shown as a secondary "Download" link
  download?: string
  // A page on this site that presents the project, shown as a secondary "Learn more" link
  about?: string
}

export const demos: Demo[] = [
  {
    name: 'ModelForge',
    url: 'https://modelforge.mindfield.dk/',
    description: 'A lightweight, scriptable modeling tool for creating and managing enterprise architecture diagrams. Fully compatible with ArchiMate standards.',
    tags: ['archimate'],
    about: '/modelforge',
    download: '/modelforge/download'
  },
  {
    name: 'Polaris',
    url: 'https://polaris.mindfield.dk/',
    description: 'An enterprise technology catalog for managing and documenting technology assets within an organization.',
    tags: ['sbom'],
    repo: 'https://github.com/localgod/polaris'
  }
]
