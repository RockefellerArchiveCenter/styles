/*!
*   Disclosure Menu Keyboard Behaviour
*   This content is licensed according to the W3C Software License at
*   https://www.w3.org/Consortium/Legal/2015/copyright-software-and-document
*/

/**
 * Opens and closes the dropdown menus in complex navigation, and adds keyboard support.
 *
 * 1. Runs on the list with `id="disclosure-nav"`. Each button in the list with `aria-expanded`
 *    and `aria-controls` opens the `ul` next to it.
 * 2. Only one menu is open at a time.
 *
 * Based on https://github.com/w3c/aria-practices/blob/d367ea5358/examples/disclosure/js/disclosureMenu.js
 */
var DisclosureNav = function (domNode) {
  this.rootNode = domNode;
  this.triggerNodes = [];
  this.controlledNodes = [];
  this.openIndex = null;
  this.useArrowKeys = true;
};

DisclosureNav.prototype.init = function () {
  var buttons = this.rootNode.querySelectorAll('button[aria-expanded][aria-controls]');
  for (var i = 0; i < buttons.length; i++) {
    var button = buttons[i];
    var menu = button.parentNode.querySelector('ul');
    if (menu) {
      // save the button and the menu it controls
      this.triggerNodes.push(button);
      this.controlledNodes.push(menu);

      // start with the menu closed
      button.setAttribute('aria-expanded', 'false');
      this.toggleMenu(menu, false);

      menu.addEventListener('keydown', this.handleMenuKeyDown.bind(this));
      button.addEventListener('click', this.handleButtonClick.bind(this));
      button.addEventListener('keydown', this.handleButtonKeyDown.bind(this));
    }
  }

  this.rootNode.addEventListener('focusout', this.handleBlur.bind(this));
};

DisclosureNav.prototype.toggleMenu = function (domNode, show) {
  if (domNode) {
    domNode.style.display = show ? 'block' : 'none';
  }
};

DisclosureNav.prototype.toggleExpand = function (index, expanded) {
  // close the open menu, if it's a different one
  if (this.openIndex !== index) {
    this.toggleExpand(this.openIndex, false);
  }

  if (this.triggerNodes[index]) {
    this.openIndex = expanded ? index : null;
    this.triggerNodes[index].setAttribute('aria-expanded', expanded);
    this.toggleMenu(this.controlledNodes[index], expanded);
  }
};

DisclosureNav.prototype.controlFocusByKey = function (keyboardEvent, nodeList, currentIndex) {
  switch (keyboardEvent.key) {
    case 'ArrowUp':
    case 'ArrowLeft':
      keyboardEvent.preventDefault();
      if (currentIndex > -1) {
        var prevIndex = Math.max(0, currentIndex - 1);
        nodeList[prevIndex].focus();
      }
      break;
    case 'ArrowDown':
    case 'ArrowRight':
      keyboardEvent.preventDefault();
      if (currentIndex > -1) {
        var nextIndex = Math.min(nodeList.length - 1, currentIndex + 1);
        nodeList[nextIndex].focus();
      }
      break;
    case 'Home':
      keyboardEvent.preventDefault();
      nodeList[0].focus();
      break;
    case 'End':
      keyboardEvent.preventDefault();
      nodeList[nodeList.length - 1].focus();
      break;
  }
};

// Close the open menu when focus leaves the navigation
DisclosureNav.prototype.handleBlur = function (event) {
  var menuContainsFocus = this.rootNode.contains(event.relatedTarget);
  if (!menuContainsFocus && this.openIndex !== null) {
    this.toggleExpand(this.openIndex, false);
  }
};

DisclosureNav.prototype.handleButtonKeyDown = function (event) {
  var targetButtonIndex = this.triggerNodes.indexOf(document.activeElement);

  if (event.key === 'Escape') {
    this.toggleExpand(this.openIndex, false);
  } else if (this.useArrowKeys && this.openIndex === targetButtonIndex && event.key === 'ArrowDown') {
    // move focus into the open menu
    event.preventDefault();
    this.controlledNodes[this.openIndex].querySelector('a').focus();
  } else if (this.useArrowKeys) {
    // move focus between the buttons
    this.controlFocusByKey(event, this.triggerNodes, targetButtonIndex);
  }
};

DisclosureNav.prototype.handleButtonClick = function (event) {
  var button = event.target;
  var buttonIndex = this.triggerNodes.indexOf(button);
  var buttonExpanded = button.getAttribute('aria-expanded') === 'true';
  this.toggleExpand(buttonIndex, !buttonExpanded);
};

DisclosureNav.prototype.handleMenuKeyDown = function (event) {
  if (this.openIndex === null) {
    return;
  }

  var menuLinks = Array.prototype.slice.call(this.controlledNodes[this.openIndex].querySelectorAll('a'));
  var currentIndex = menuLinks.indexOf(document.activeElement);

  if (event.key === 'Escape') {
    // return focus to the button, then close the menu
    this.triggerNodes[this.openIndex].focus();
    this.toggleExpand(this.openIndex, false);
  } else if (this.useArrowKeys) {
    // move focus between the links
    this.controlFocusByKey(event, menuLinks, currentIndex);
  }
};

window.addEventListener('load', function (event) {
  var menus = document.querySelectorAll('#disclosure-nav');
  var disclosureMenus = [];

  for (var i = 0; i < menus.length; i++) {
    disclosureMenus[i] = new DisclosureNav(menus[i]);
    disclosureMenus[i].init();
  }
}, false);
