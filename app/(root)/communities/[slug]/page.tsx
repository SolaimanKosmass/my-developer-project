type Props = {
  params: Promise<{
    slug: string
  }>
}

const Page = async ({ params }: Props) => {
  const { slug } = await params

  const community = {
    name: slug,
    description:
      "This is a community for developers who love building modern web apps.",
    members: 1280,
    category: "Software Development"
  }

  return (
    <div>
      <h1>{community.name} community</h1>
      <p>{community.description}</p>
      <p><strong>Members:</strong> {community.members}</p>
      <p><strong>Category:</strong> {community.category}</p>
    </div>
  )
}

export default Page 
