import { LuBuilding2, LuCalendarDays, LuHeart, LuRepeat } from "react-icons/lu";

const photos = "/images/Finalized_Landing_Photos";
const landingPhotos = "/images/landingPhotos";

export const donateContent = {
  banner: "/images/about/Header.jpg",
  impactDescription: "DESCRIPTION HERE",
  impactPhotos: [
    {
      src: `${landingPhotos}/PresentationsPlenary.png`,
      alt: "Students listening to a conference presentation",
    },
    {
      src: `${photos}/6.Landing.LC2025.JPG`,
      alt: "A participant recording ideas from a listening circle",
    },
    {
      src: `${photos}/12.Landing.Photo2024.LCpresent.jpg`,
      alt: "Students presenting their group's ideas at Elevating Student Voices",
    },
    {
      src: `${photos}/15.Landing.deliberation.jpg`,
      alt: "Students discussing different perspectives on education",
    },
  ],
  optionsDescription: "DESCRIPTION HERE",
  options: [
    {
      title: "One-Time",
      buttonLabel: "Donate Once",
      Icon: LuHeart,
      imageSrc: `${photos}/3.Landing2023.jpg`,
      imageAlt: "Two students arriving at Elevating Student Voices",
    },
    {
      title: "Monthly",
      buttonLabel: "Donate Monthly",
      Icon: LuRepeat,
      imageSrc: `${landingPhotos}/GroupSession2.png`,
      imageAlt: "Students working together around a table",
    },
    {
      title: "Annually",
      buttonLabel: "Donate Annually",
      Icon: LuCalendarDays,
      imageSrc: `${landingPhotos}/Presentations3.png`,
      imageAlt: "Three students sharing their work with an audience",
    },
    {
      title: "Corporate",
      buttonLabel: "Corporate Giving",
      Icon: LuBuilding2,
      imageSrc: `${landingPhotos}/Levin.png`,
      imageAlt: "Community partners gathered at a conference",
    },
  ],
};
