import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import vm from 'node:vm'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('host entry exports a no-op plugin', async () => {
  const mod = await import(pathToFileURL(path.join(root, 'lib/index.js')).href)
  assert.equal(mod.name, 'dsh-provider-badges')
  assert.deepEqual(mod.inject, [])
  assert.equal(typeof mod.apply, 'function')
  mod.apply()
})

test('client entry registers and injects the badge stylesheet', () => {
  const styles = []
  const document = {
    head: {
      appendChild(node) {
        styles.push(node)
      },
    },
    createElement(tagName) {
      return {
        tagName: tagName.toUpperCase(),
        dataset: {},
        textContent: '',
        remove() {
          const at = styles.indexOf(this)
          if (at !== -1) styles.splice(at, 1)
        },
      }
    },
    querySelector() {
      return null
    },
  }

  let registration
  const window = {
    __ModuleLoader__: {
      load(spec) {
        registration = spec
      },
    },
  }

  const source = readFileSync(path.join(root, 'lib/client.js'), 'utf8')
  vm.runInNewContext(source, { window, document, Symbol })

  assert.equal(registration.id, 'dsh-provider-badges')
  const exports = registration.factory(() => ({}))
  assert.equal(exports.name, 'dsh-provider-badges')
  assert.equal(typeof exports.apply, 'function')

  const disposers = []
  exports.apply({
    effect(setup, label) {
      assert.equal(label, 'provider-badges: styles')
      const dispose = setup()
      if (typeof dispose === 'function') disposers.push(dispose)
    },
  })

  assert.equal(styles.length, 1)
  const style = styles[0]
  assert.equal(style.dataset.plugin, 'dsh-provider-badges')
  assert.match(style.textContent, /\[data-menu-group-heading\]/)
  assert.match(style.textContent, /background: #0a0a0a/)
  assert.match(style.textContent, /aria-label\*="\/model"/)
  assert.match(style.textContent, /\[data-stuck\]/)

  assert.equal(disposers.length, 1)
  disposers[0]()
  assert.equal(styles.length, 0)
})

test('manifest declares a DSH bundle patch and client entry', () => {
  const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.equal(pkg.exports['.'], './lib/index.js')
  assert.equal(pkg.exports['./client'], './lib/client.js')
  const patch = readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8')
  assert.match(patch, /name: dsh-provider-badges/)
})
