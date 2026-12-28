import { useParams, Link } from 'react-router';

export default function ProductDetailsPage() {
  const { id } = useParams();

  return (
    <>
      <p>Product details: {id} </p>
      <Link to="/">Back</Link>
    </>
  );
}
