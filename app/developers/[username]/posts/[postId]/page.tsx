type Props = {
  params: Promise<{
    username: string
    postId: string
  }>
}

const Page = async ({ params }: Props) => {
  const { username, postId } = await params
  return (
    <div>
      <h1>
        Developer: {username}
      </h1>

      <h2>
        Post ID: {postId}
      </h2>
    </div>
  )
}

export default Page