import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const sampleBlog = {
    id: '123',
    title: 'Component testing is done with react-testing-library',
    author: 'Test Author',
    url: 'https://example.com/testing',
    likes: 7,
    user: {
      username: 'tester',
      name: 'Tester User',
    },
  }

  test('renders title and author, but not url or likes by default', () => {
    const { container } = render(
      <Blog
        blog={sampleBlog}
        handleLike={() => {}}
        handleDelete={() => {}}
        currentUser={sampleBlog.user}
      />
    )

    const summary = container.querySelector('.blog-summary')
    expect(summary).toHaveTextContent(sampleBlog.title)
    expect(summary).toHaveTextContent(sampleBlog.author)

    expect(screen.queryByText(sampleBlog.url)).toBeNull()
    expect(screen.queryByText(/likes 7/)).toBeNull()
  })

  test('renders url and likes when the view button is clicked', async () => {
    const user = userEvent.setup()

    render(
      <Blog
        blog={sampleBlog}
        handleLike={() => {}}
        handleDelete={() => {}}
        currentUser={sampleBlog.user}
      />
    )

    await user.click(screen.getByText('view'))

    expect(screen.getByText(sampleBlog.url)).toBeVisible()
    expect(screen.getByTestId('likes-count')).toHaveTextContent('7')
  })

  test('clicking the like button twice calls event handler twice', async () => {
    const user = userEvent.setup()
    const mockLike = vi.fn()

    render(
      <Blog
        blog={sampleBlog}
        handleLike={mockLike}
        handleDelete={() => {}}
        currentUser={sampleBlog.user}
      />
    )

    await user.click(screen.getByText('view'))
    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockLike.mock.calls).toHaveLength(2)
  })
})
