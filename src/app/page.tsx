// 'use client'
// import { useState, useEffect } from 'react'
// import FeedCard from '../components/FeedCard'
// import { Feed } from '../types'
// import InfiniteScroll from 'react-infinite-scroll-component'

// export default function Page() {
//   const [feeds, setFeeds] = useState<Feed[]>([])
//   const [page, setPage] = useState(1)
//   const [hasMore, setHasMore] = useState(true)

//   const fetchFeeds = async () => {
//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/feeds?page=${page}&limit=10`)
//     const data: Feed[] = await res.json()
//     if (data.length === 0) setHasMore(false)
//     setFeeds(prev => [...prev, ...data])
//     setPage(prev => prev + 1)
//   }

//   useEffect(() => { fetchFeeds() }, [])

//   return (
//     <InfiniteScroll dataLength={feeds.length} next={fetchFeeds} hasMore={hasMore} loader={<h4>Loading...</h4>} endMessage={<p>No more feeds</p>}>
//       {feeds.map(feed => <FeedCard key={feed.id} feed={feed} />)}
//     </InfiniteScroll>
//   )
// }
'use client'
import { useState, useEffect } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { Feed, getFeeds } from '../lib/api'
import FeedCard from '../components/FeedCard'
import CreateFeedPage from './create/page'

export default function Page() {
  const [feeds, setFeeds] = useState<Feed[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchFeeds = async () => {
    try {
      const data = await getFeeds(page, 10)
      if (data.length === 0) setHasMore(false)
      setFeeds(prev => [...prev, ...data])
      setPage(prev => prev + 1)
    } catch (err) {
      console.error(err)
    }
  }

// Fix:
useEffect(() => {
  fetchFeeds()
}, [fetchFeeds])


  return (
    <>
    <CreateFeedPage/>
    <InfiniteScroll dataLength={feeds.length} next={fetchFeeds} hasMore={hasMore} loader={<h4>Loading...</h4>}>
      {feeds.map(feed => <FeedCard key={feed.id} feed={feed} />)}
    </InfiniteScroll>
    </>

  )
}
