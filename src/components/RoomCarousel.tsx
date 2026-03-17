
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import image1 from "@/assets/work/room/051_AquitaineCt_May2023(1).jpg";
import image2 from "@/assets/work/room/085_TV_AquitaneCt_May2023(1).jpg";
import image3 from "@/assets/work/room/151_AquitaineCt_May2023(1).jpg";
import image4 from "@/assets/work/room/182_AquitaneCt_May2023(1).jpg";
import image5 from "@/assets/work/room/196_AquitaineCt_May2023(1).jpg";
import image6 from "@/assets/work/room/2-5(16)(1).jpg";
import image7 from "@/assets/work/room/2-5(5)(1).jpg";
import image8 from "@/assets/work/room/DSC_0229-HDR-EditFinal(1).jpg";
import image9 from "@/assets/work/room/DSC_0250-EditFinal(1).jpg";
import image10 from "@/assets/work/room/DSC_0267-HDR-EditFinal(1).jpg";
import image11 from "@/assets/work/room/DSC_0280-HDR-EditFinal(1).jpg";
import image12 from "@/assets/work/room/DSC_0295-EditFinal(1).jpg";
import image13 from "@/assets/work/room/DSC_0375-HDR-EditFinal(1).jpg";
import image14 from "@/assets/work/room/DSC_0391-HDR-EditFinal(1).jpg";
import image15 from "@/assets/work/room/DSC_0452-HDR-EditFinal(1).jpg";
import image16 from "@/assets/work/room/Final-1-2(1).jpg";
import image17 from "@/assets/work/room/Hulbert(1).jpg";
import image18 from "@/assets/work/room/IMG_1626(1).jpeg";
import image19 from "@/assets/work/room/IMG_1634(1).jpeg";
import image20 from "@/assets/work/room/New(1).jpg";

const images = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
  image16,
  image17,
  image18,
  image19,
  image20,
];

const RoomCarousel = () => {
  return (
    <Carousel className="w-full h-full">
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <img src={image} alt={`Room image ${index + 1}`} className="w-full h-full object-cover" />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default RoomCarousel;
