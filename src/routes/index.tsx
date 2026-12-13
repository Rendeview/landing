import Hero from "~/components/Hero";
import Carousel from "~/components/Carousel";
import PopularEventCategories from "~/components/PopularEventCategories";

export default function Home() {
  return (
    <main class="text-center mx-auto text-gray-700 bg-gray-100 p-4">
      <Hero/>
      {/* <h1 class="max-6-xs text-6xl text-sky-700 font-thin uppercase my-16">Popular Event Categories</h1> */}
      <br/>
      {/* <CardCategory/> */}
      <Carousel sectionTitle="Popular Event Categories" sectionCTA="View All" children={<PopularEventCategories/>}/>
    {/*About us*/}
    <section class="bg-white dark:bg-gray-100">
    <div class="gap-8 items-center py-8 px-4 mx-auto max-w-screen-xl xl:gap-16 md:grid md:grid-cols-2 sm:py-16 lg:px-6">
        <div class="mt-4 md:mt-0">
            <h2 class="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-gray-400">About us</h2>
            <p class="mb-6 font-light text-gray-500 md:text-lg dark:text-gray-400">
              Rendeview is a social platform that acts as a hub for all possible outgoing needs. We believe the magic of direct human interaction can foster organic relationships and overall fun. Sometimes finding those connections can be difficult so we found a way to make it available to everyone.
            </p>
        </div>
        <img class="w-full rounded-lg dark:hidden" src="about/about_img1.jpg" alt="dashboard image"/>
        <img class="w-full rounded-lg hidden dark:block" src="about/about_img1.jpg" alt="dashboard image"/>
    </div>
</section>
{/*end about us*/}
{/*Private events*/}
    <section class="bg-white dark:bg-gray-100">
    <div class="gap-8 items-center py-8 px-4 mx-auto max-w-screen-xl xl:gap-16 md:grid md:grid-cols-2 sm:py-16 lg:px-6">
        <img class="w-full dark:hidden" src="about/about_img2.jpg" alt="dashboard image"/>
        <img class="w-full rounded-lg hidden dark:block" src="about/about_img2.jpg" alt="dashboard image"/>
        <div class="mt-4 md:mt-0">
            <h2 class="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-gray-400">Private Events</h2>
            <p class="mb-6 font-light text-gray-500 md:text-lg dark:text-gray-400">
            Along with social connections in the community, we offer a platform to generate buzz for your event by creating a hub for already outgoing people.
            </p>
            <a href="#" class="inline-flex items-center text-white bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900">
                Learn More
                <svg class="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
            </a>
        </div>
    </div>
</section>
{/*end private events*/}
    </main>
  );
}
