export const metadata = {
  title: "Communities",
}
import React from 'react'

const Page = () => {
  return (
    <div>
      <h1>Communities</h1>

      <ul>
        <li>
          <a href="/communities/web-development">
            Web Development Community
          </a>
        </li>

        <li>
          <a href="/communities/mobile-development">
            Mobile Development Community
          </a>
        </li>

        <li>
          <a href="/communities/ui-ux">
            UI/UX Community
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Page