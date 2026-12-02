import React from 'react'
import PageBanner from '../Components/PageBanner'

import ExploreOurCinemas from '../Components/cinemas/ExploreOurCinemas'
import TheArtofMovieEntertainment from '../Components/cinemas/TheArtofMovieEntertainment'
import WhereEntertainmentComesAlive from '../Components/cinemas/WhereEntertainmentComesAlive'
import DiscoverOurCinemas from '../Components/cinemas/DiscoverOurCinemas'
import WhyChooseLuma from '../Components/cinemas/WhyChooseLuma'




const Cinemas = () => {
  return (
    <div>

        <PageBanner 
        title="Discover our Cinemas" 
        subtitle="Discover the magic of Cinema"
        backgroundImage="luma_hero_background_with_props.png"
        />
        

        <DiscoverOurCinemas />
        <ExploreOurCinemas />
        <TheArtofMovieEntertainment />
        <WhereEntertainmentComesAlive />
      <WhyChooseLuma />
    
      
        </div>
  )
}

export default Cinemas