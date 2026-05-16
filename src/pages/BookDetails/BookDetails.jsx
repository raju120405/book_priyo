import React from 'react';
import { SiPlanetscale } from 'react-icons/si';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const {id} = useParams();
    const bookId = parseInt(id)
    const data = useLoaderData();
    const singleBook=data.find(book=>book.bookId===bookId);
    const { bookName,image,category,publisher,review,author,totalPages} = singleBook
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row">
    <img
      src={image}
      className="max-w-sm rounded-lg shadow-2xl h-96"
    />
    <div>
      <h1 className="text-5xl font-bold">{bookName}</h1>
      <h2 className='font-bold'>By: {author}</h2>
      <p className="py-6">
       <span className='font-bold'>Review:</span> {review}
      </p>
      <p><span className='font-bold'>Page:</span> {totalPages}</p>
      <p><span className='font-bold'>Category:</span> {category}</p>
     <div className='mt-4'>
         <button className="btn btn-primary mr-6">Read Now</button>
      <button className="btn btn-secondary">Wish List</button>
     </div>
    </div>
  </div>
</div>
    );
};

export default BookDetails;