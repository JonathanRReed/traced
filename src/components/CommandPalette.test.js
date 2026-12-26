import { expect, mock, test } from 'bun:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const navigate = mock(() => {})
mock.module('astro:transitions/client', () => ({ navigate }))
mock.module('@/components/starwind-react/button', () => ({ Button: 'button' }))
const { CommandPalette } = await import('./CommandPalette')

test('Enter activates the selected result only in the search input', () => {
  // Capture the dialog handler and input ref before server rendering strips them.
  let dialog
  function Probe() {
    dialog = CommandPalette().props.children
    return null
  }
  renderToStaticMarkup(createElement(Probe))
  const [, input, close] = dialog.props.children[0].props.children
  input.props.ref.current = input
  const preventDefault = mock(() => {})
  dialog.props.onKeyDown({ key: 'Enter', target: close, preventDefault })
  expect(preventDefault).not.toHaveBeenCalled()
  expect(navigate).not.toHaveBeenCalled()

  dialog.props.onKeyDown({ key: 'Enter', target: input, preventDefault })
  expect(preventDefault).toHaveBeenCalledTimes(1)
  expect(navigate).toHaveBeenCalledWith('/')
})
