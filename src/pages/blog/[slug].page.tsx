import { posts, postMap } from '../../data/posts'
export { default } from '../BlogPost'
export const getStaticPaths = () => ({ paths: posts.map(({ slug }) => ({ params: { slug } })), fallback: false })
export const getStaticProps = ({ params }: { params: { slug: string } }) => ({
  props: { slug: params.slug, title: postMap[params.slug].title },
})
