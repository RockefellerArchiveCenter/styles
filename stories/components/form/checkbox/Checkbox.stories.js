import Checkbox from './checkbox.handlebars'
import CheckboxGroup from './checkboxFieldset.handlebars'
import checkboxColors from './colors.json'
import checkboxItems from './items.json'

export default {
  component: Checkbox,
  title: "Components/Form/Checkbox"
};

export const colors = (args) => (
  checkboxColors.map(c => Checkbox({ class: c.class, name: c.name, text: c.text, ...args })).join('')
)

export const required = (args) => Checkbox(args)
required.args = {
  class: 'checkbox--orange',
  text: 'Very important checkbox',
  name: 'value',
  required: true
}

export const groupedCheckboxes = (args) => CheckboxGroup(args)
groupedCheckboxes.args = {
  legend: 'Format',
  items: checkboxItems
}

export const withError = (args) => Checkbox(args)
withError.args = {
  ...required.args,
  name: 'important',
  invalid: true
}

export const groupWithError = (args) => CheckboxGroup(args)
groupWithError.args = {
  legend: 'Allowed Algorithm(s) for Manifest Files',
  name: 'manifests_allowed',
  items: [
    { text: 'sha256', name: 'sha256' },
    { text: 'sha512', name: 'sha512' }
  ],
  required: true,
  invalid: true
}
