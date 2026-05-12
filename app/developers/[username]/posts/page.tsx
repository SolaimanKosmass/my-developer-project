import Link from "next/link"
import React from "react"

const page = () => {
  return (
    <div>
      <ul>
        <li>
          <Link href="/developers/john-doe/posts/1">Post 1</Link>
        </li>
        <li>
          <Link href="/developers/john-doe/posts/2">Post 2</Link>
        </li>
        <li>
          <Link href="/developers/john-doe/posts/3">Post 3</Link>
        </li>
      </ul>
    </div>
  )
}

export default page
