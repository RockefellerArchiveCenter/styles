import TableOfContents from './tableOfContents.handlebars'
import listItems from './listItems';
import '../../../javascripts/disclosure-toggle.js'

export default {
  component: TableOfContents,
  title: "Components/Table of Contents",
  args:{
    ariaLabel: 'table of contents',
    listItems: listItems,
  }
};

export const neutral = (args) => TableOfContents({ class: 'toc--neutral', ...args })

export const blue = (args) => TableOfContents({ class: 'toc--blue', ...args })

export const orange = (args) => TableOfContents({ class: 'toc--orange', ...args })

export const withPageMenu = (args) => TableOfContents({ class: 'toc--orange', pageMenu: true, ...args })
// Use an iframe on the docs page so the button opens this table of contents. The other examples have the same id.
withPageMenu.parameters = { docs: { story: { inline: false, height: '600px' } } }

export const withSection = (args) => TableOfContents({ class: 'toc--neutral', title: 'Digital Preservation Policy', ...args })

export const skipNavigation = (args) => TableOfContents({ class: 'toc--blue', skipNavigation: true, ...args })