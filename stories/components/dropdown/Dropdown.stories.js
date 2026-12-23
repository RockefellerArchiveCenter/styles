import Dropdown from './dropdown.handlebars'
import '../../../javascripts/disclosure-toggle.js'

export default {
  component: Dropdown,
  title: "Components/Dropdown",
  args:{
    buttonText:'Actions',
    iconBefore: 'settings',
    linkTarget: '#'
  }
};

export const basic = (args) => Dropdown(args)