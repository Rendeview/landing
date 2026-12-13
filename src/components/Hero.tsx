export default function Hero(){
    return (
        <section class="bg-[url(/about/bg_about.png)] rounded-md" >
    <div class="grid max-w-screen-xl aspect-[3/1] lg:gap-4 grid-flow-col xl:gap-0 lg:grid-rows-3 lg:grid-cols-1">
          {/* <div class="bg-black/30 backdrop-blur-lg w-lg h-lg"></div> */}

        <div class="mr-auto place-self-center lg:col-span-1 lg:row-span-3 bg-black/30 backdrop-blur-lg w-[50%] h-[100%] pt-[8%]">
            <h1 class="max-w-2xl mb-4 text-4xl tracking-tight leading-none md:text-5xl xl:text-6xl text-white font-knewave">Invite <br/> Serendipity</h1>
            {/* <p class="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">We help bars and restaurants find outgoing people.</p> */}
            <a href="#" class="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
                
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2 6.3-6.4 2.1 2-6.3z"/></svg>            </a>
            {/*
            <a href="#" class="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
            */}
            <a href="#" class="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900">
  
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="16 3 21 8 8 21 3 21 3 16 16 3"></polygon></svg>            
            </a> 
        </div>
        
    </div>
    {/* <div class="hidden lg:mt-0 lg:col-span-5 lg:flex"> */}
            {/* <img src="./public/about/bg_about.png" alt="mockup"/> */}
                  {/* <img src="./public/about/bg_about.png" class="mr-3 h-100 sm:h-100" alt="rendeview logo Logo" /> */}
        {/* </div>                 */}
</section>
    );
}