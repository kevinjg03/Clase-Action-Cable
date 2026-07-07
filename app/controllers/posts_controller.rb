class PostsController < ApplicationController
  def index
    posts = Post.order(created_at: :desc).map do |post|
      serialize_post(post)
    end

    render inertia: "Posts/Index", props: {
      posts: posts
    }
  end

  def show
    post = Post.find(params[:id])

    render inertia: "Posts/Show", props: {
      post: serialize_post(post)
    }
  end

  def create
    post = Post.new(post_params)

    if post.save
      redirect_to post_path(post), notice: "Post publicado."
    else
      redirect_to root_path, inertia: {
        errors: post.errors
      }
    end
  end

  private

  def post_params
    params.require(:post).permit(:author_name, :title, :body)
  end

  def serialize_post(post)
    {
      id: post.id,
      author_name: post.author_name,
      title: post.title,
      body: post.body,
      created_at: post.created_at.strftime("%d/%m/%Y %H:%M")
    }
  end
end
