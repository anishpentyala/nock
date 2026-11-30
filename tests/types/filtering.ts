// Check the published declarations rather than the source types.
// eslint-disable-next-line n/no-missing-import
import nock from '../../dist/index.js'

const scope = nock('http://example.test')
scope
  .filteringPath(/id=\d+/, 'id=1')
  .get('/')
  .reply(200)
scope.filteringPath(path => path.replace(/id=\d+/, 'id=1'))
scope.filteringRequestBody(/secret/g, 'redacted')
scope.filteringRequestBody((body, recordedBody) => {
  const input: string = body
  const expected: string = recordedBody
  return input === expected ? input : 'different'
})

// @ts-expect-error A filter is required.
scope.filteringPath()
// @ts-expect-error A regexp requires a replacement.
scope.filteringPath(/id/)
// @ts-expect-error A path filter must return a string.
scope.filteringPath(() => 1)
// @ts-expect-error A body filter is required.
scope.filteringRequestBody()
// @ts-expect-error A regexp requires a replacement.
scope.filteringRequestBody(/secret/)
// @ts-expect-error A body filter must return a string.
scope.filteringRequestBody(() => 1)
