const BUNNY_CDN_API_KEY = 'd359620a-2fa0-4a6a-bee7c6754828-9d7d-48df'
const BUNNY_CDN_VIDEO_LIBRARY_ID = '595144'
const BUNNY_CDN_API_BASE_URL = 'https://video.bunnycdn.com'

async function testBunnyApi() {
  console.log('Testing Bunny CDN API with credentials:')
  console.log('API Key:', BUNNY_CDN_API_KEY)
  console.log('Video Library ID:', BUNNY_CDN_VIDEO_LIBRARY_ID)
  console.log('---')

  const endpoints = [
    `${BUNNY_CDN_API_BASE_URL}/library/${BUNNY_CDN_VIDEO_LIBRARY_ID}/streams`,
    `${BUNNY_CDN_API_BASE_URL}/library/${BUNNY_CDN_VIDEO_LIBRARY_ID}/stream`,
    `${BUNNY_CDN_API_BASE_URL}/v1/library/${BUNNY_CDN_VIDEO_LIBRARY_ID}/streams`,
    `${BUNNY_CDN_API_BASE_URL}/v2/library/${BUNNY_CDN_VIDEO_LIBRARY_ID}/streams`
  ]

  for (let endpoint of endpoints) {
    try {
      console.log(`Testing endpoint: ${endpoint}`)
      
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'AccessKey': BUNNY_CDN_API_KEY,
          'Content-Type': 'application/json',
        },
      })
      
      const responseText = await response.text()
      console.log(`Response Status: ${response.status} ${response.statusText}`)
      console.log(`Response Text: ${responseText}`)
      console.log('---')
      
      // Try to parse JSON
      try {
        const data = JSON.parse(responseText)
        console.log('JSON Parse Success:')
        console.log(data)
        console.log('---')
      } catch (parseError) {
        console.log('JSON Parse Error:', parseError.message)
        console.log('---')
      }
      
    } catch (error) {
      console.log(`Error: ${error.message}`)
      console.log('---')
    }
  }

  console.log('=== Test Complete ===')
}

testBunnyApi()
