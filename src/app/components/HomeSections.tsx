'use client'

import Image from 'next/image'
import Price from './Price'

const sections = [
  {
    title: 'Recent Searches',
    items: [
      { img: '/products/shirt.png', name: 'Casual Shirt', price: 399 },
      { img: '/products/shoes.png', name: 'Running Shoes', price: 999 },
      { img: '/products/shoes.png', name: 'Running Shoes', price: 999 },
      { img: '/products/earbuds.png', name: 'Earbuds', price: 799 },
      { img: '/products/earbuds.png', name: 'Earbuds', price: 799 },
      { img: '/products/watch.png', name: 'Smart Watch', price: 1299 },
      { img: '/products/watch.png', name: 'Smart Watch', price: 1299 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
      { img: '/products/bag.png', name: 'Backpacks', price: 499 },
    ],
  },
  {
    title: 'Top Deals',
    items: [
      { img: '/products/saree.png', name: 'Sarees', price: 499 },
      { img: '/products/tshirt.png', name: 'T-Shirts', price: 249 },
      { img: '/products/shoes.png', name: 'HRX Shoes', price: 999 },
      { img: '/products/shoes.png', name: 'HRX Shoes', price: 999 },
      { img: '/products/necklace.png', name: 'Jewellery', price: 299 },
      { img: '/products/necklace.png', name: 'Jewellery', price: 299 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
      { img: '/products/hoodie.png', name: 'Hoodies', price: 799 },
    ],
  },
  {
    title: 'Trending Now',
    items: [
      { img: '/products/phone1.png', name: 'Smartphones', price: 6999 },
      { img: '/products/laptop.png', name: 'Laptops', price: 29999 },
      { img: '/products/laptop.png', name: 'Laptops', price: 29999 },
      { img: '/products/tablet.png', name: 'Tablets', price: 9999 },
      { img: '/products/headphone.png', name: 'Headphones', price: 499 },
      { img: '/products/headphone.png', name: 'Headphones', price: 499 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
      { img: '/products/camera.png', name: 'Cameras', price: 14999 },
    ],
  },
]

export default function HomeSections() {
  return (
    <div className="w-screen bg-gray-50 dark:bg-[#0d0d0d] mt-0 mb-10 space-y-14 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-x-hidden">

      {sections.map((section, index) => (
        <section key={index} className="w-full">
          {/* Section Title */}
          <h2 className="text-lg md:text-xl font-semibold mb-5 text-gray-900 dark:text-white px-6 md:px-10">
            {section.title}
          </h2>

          {/* Product Row */}
          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-3 px-4 md:px-8">
            {section.items.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center min-w-[150px] md:min-w-[190px] bg-white dark:bg-[#1b1b1b] border border-gray-100 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-transform hover:scale-[1.03] cursor-pointer shrink-0"
              >
                <div className="w-full h-44 md:h-56 relative">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="text-center py-3">
                  <p className="text-sm md:text-base font-medium text-gray-800 dark:text-gray-100">
                    {item.name}
                  </p>
                  <p className="text-xs md:text-sm text-sky-600 font-semibold">
                    <Price value={item.price} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
