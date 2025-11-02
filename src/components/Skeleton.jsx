const Skeleton = ({ className = '', variant = 'default' }) => {
  const variants = {
    default: 'bg-white/20 animate-pulse',
    card: 'bg-white/10 animate-pulse',
    text: 'bg-white/20 h-4 animate-pulse rounded',
    circle: 'bg-white/20 rounded-full animate-pulse',
  }

  return (
    <div
      className={`${variants[variant]} ${className}`}
    />
  )
}

export default Skeleton

export const SkeletonCard = () => {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-golden/20">
      <Skeleton variant="circle" className="w-48 h-48 mx-auto mb-6" />
      <Skeleton variant="text" className="w-3/4 h-8 mx-auto mb-4" />
      <Skeleton variant="text" className="w-1/2 h-6 mx-auto mb-6" />
      <div className="space-y-3 mb-8">
        <Skeleton variant="text" className="w-full h-4" />
        <Skeleton variant="text" className="w-full h-4" />
        <Skeleton variant="text" className="w-3/4 h-4" />
      </div>
      <Skeleton variant="default" className="w-full h-12 rounded-full" />
    </div>
  )
}

export const SkeletonGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-golden/20">
          <Skeleton variant="default" className="aspect-square" />
          <div className="p-4">
            <Skeleton variant="text" className="w-3/4 h-6 mb-2" />
            <Skeleton variant="text" className="w-1/2 h-4" />
          </div>
        </div>
      ))}
    </div>
  )
}




