import createClient from 'openapi-fetch'
import type { paths } from '@quri/contracts/types'

/** jsdom で URL を組み立てられる baseUrl を持ち、fetch を委譲して vi.spyOn(globalThis, 'fetch') を効かせる。 */
export const testClient = createClient<paths>({
  baseUrl: 'http://localhost',
  fetch: (input, init) => globalThis.fetch(input, init),
})
