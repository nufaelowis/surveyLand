"use client"
import ImgCard from './ImgCard' 
import { secondSectionData } from '@/modules/landing/utils/data'
const Card2Content = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {secondSectionData.map((item) => (
        <ImgCard
          key={item.id}
          img={item.img}
          alt={item.alt}
          titleKey={item.titleKey}
          textKey={item.textKey}
        />
      ))}
    </div>
  )
}

export default Card2Content
