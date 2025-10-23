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

  useEffect(() => {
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

    fetchFeeds()
  }, [page]) // depends only on page if needed

  const fetchNextPage = async () => {
    try {
      const data = await getFeeds(page, 10)
      if (data.length === 0) setHasMore(false)
      setFeeds(prev => [...prev, ...data])
      setPage(prev => prev + 1)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <>
      <CreateFeedPage/>
      <InfiniteScroll
        dataLength={feeds.length}
        next={fetchNextPage}
        hasMore={hasMore}
        loader={<h4>Loading...</h4>}
      >
        {feeds.map(feed => <FeedCard key={feed.id} feed={feed} />)}
      </InfiniteScroll>
    </>
  )
}
