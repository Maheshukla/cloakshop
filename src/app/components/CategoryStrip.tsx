'use client'
import Image from 'next/image'

const categories = [
  { name: 'Fashion', img: '/categories/fashion.png' },
  { name: 'Men', img: '/categories/men.png' },
  { name: 'Women', img: '/categories/women.png' },
  { name: 'Kids', img: '/categories/kids.png' },
  { name: 'Accessories', img: '/categories/accessories.png' },
  { name: 'Electronics', img: '/categories/electronics.png' },
  { name: 'Beauty', img: '/categories/beauty.png' },
  { name: 'Toys', img: '/categories/toys.png' },
]

export default function CategoryStrip() {
  return (
    <div className="w-full bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 overflow-x-auto">
        <div className="flex gap-6 min-w-max">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-sm font-medium text-gray-700 hover:text-sky-600 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
              </div>
              <span className="mt-2">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
