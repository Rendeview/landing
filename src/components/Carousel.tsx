import { JSX } from "solid-js";

type carouselProps={
    sectionTitle: string;
    sectionCTA: string;
    children: JSX.Element;
};

export default function Carousel(props: carouselProps){
return(
  <section class="bg-white w-full py-8 antialiased dark:bg-gray-900 md:py-16 rounded-lg">
  <div class="mx-auto max-w-screen-xl px-4 2xl:px-0">
    <div class="mb-4 flex items-center justify-between gap-4 md:mb-8">
      <h2 class="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">{props.sectionTitle}</h2>

      <a href="#" title="" class="flex items-center text-base font-medium text-primary-700 hover:underline dark:text-primary-500">
        {props.sectionCTA}
        {
            props.sectionCTA? 
            <svg class="ms-1 h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
            </svg>
            :""
        }
      </a>
    </div>
    <div class="mx-auto flex flex-col justify-center min-w-[100%]">
        {props.children}
    </div>
  </div>
</section>
);
}