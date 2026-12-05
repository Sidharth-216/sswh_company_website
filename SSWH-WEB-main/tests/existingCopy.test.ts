import { expect, test } from '@playwright/test'
import { existingCopy } from '../src/content/existingCopy'

test('existing landing copy remains unchanged', () => {
  expect(JSON.stringify(existingCopy, null, 2)).toMatchSnapshot(
    'existing landing copy.json',
  )
})
