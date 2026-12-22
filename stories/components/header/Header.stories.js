import Header from './header.handlebars'
import '../../../javascripts/disclosure-menu.js'
import '../../../javascripts/disclosure-toggle.js'

export default {
  component: Header,
  title: "Components/Header"
};

export const withTextBrand = (args) => Header(
  {
    ...args,
    class: "header--blue",
    withTextBrand: true,
    brandTitle: 'blog.rockarch.org',
    brandSubtitle: 'Rockefeller Archive Center Blog'
  }
)

export const withNavItems = (args) => Header(
  {
    ...args,
    class: "header--blue",
    withTextBrand: true,
    brandTitle: 'library.rockarch.org',
    brandSubtitle: 'The Online Collection & Catalog of Rockefeller Archive Center',
    withNavItems: true
  }
)

export const withDropdownItems = (args) => Header(
  {
    ...args,
    class: "header--white",
    withDropdownItems: true
  }
)
// disclosure-menu.js starts on the window's load event, which is usually over before a story renders
withDropdownItems.play = () => {
  if (document.readyState === 'complete') {
    window.dispatchEvent(new Event('load'))
  }
}
withDropdownItems.parameters = { docs: { story: { autoplay: true } } }

export const withSocialIcons = () => Header(
  {
    class: "header--blue",
    withSocialIcons: true
  }
)
