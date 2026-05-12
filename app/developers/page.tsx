export const metadata = {
  title: "Developers List",
}
import React from 'react'

const page = () => {
  return (
    <div>
      <ul>
        <li><a href="/developers/john-doe">John Doe</a></li>
        <li><a href="/developers/jane-smith">Jane Smith</a></li>
        <li><a href="/developers/alex-johnson">Alex Johnson</a></li>
      </ul>
    </div>
  )
}

export default page
