import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import { Button } from "./components/ui/button"
import EpicureLogo from "./assets/Epicure_logo.png"
import epicure from "./assets/epicure-logo.png"

function HomePage() {

  return (
    <div className="flex-1 bg-zinc-200">
      <div className="justify-between items-center flex bg-zinc-200">
        <img src={epicure} alt="Epicure Logo" className="h-22 w-22 m-4" />
        <NavigationMenu className=" ">
          <NavigationMenuList className="">
            <NavigationMenuItem className="">
              <NavigationMenuTrigger>Home</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                  <li>
                    <NavigationMenuLink href="/" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Home</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Return to the homepage.</p>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>About Us</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                  <li>
                    <NavigationMenuLink href="/about" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Our Story</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Learn about our journey and values.</p>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                  <li>
                    <NavigationMenuLink href="/menu" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Our Menu</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Explore our delicious offerings.</p>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Contact</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                  <li>
                    <NavigationMenuLink href="/contact" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Get in Touch</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">Contact us for reservations or inquiries.</p>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuIndicator className="data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out top-full z-[1] mt-1 flex h-2 items-end justify-center overflow-hidden">
            <div className="relative top-[70%] h-2 w-2 rotate-45 rounded-tl-sm bg-popover shadow-md" />
          </NavigationMenuIndicator>
          <NavigationMenuViewport className="top-full left-0 z-[1] mt-2  origin-top-center overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg transition-[width,transform] duration-300 sm:w-auto" />
        </NavigationMenu>
        <div>
          <Button variant="default" size="lg" className="mr-4 mb-4 bg-yellow-700 hover:bg-yellow-600">Entrar</Button>
        </div>
      </div>
      <div className="flex min-h-screen bg-zinc-200 flex-col items-center justify-center">
        <div className=" text-center m-8">
          <h2 className="scroll-m-20 border-b pb-2 text-6xl font-semibold tracking-tight first:mt-0">
            Elevamos o<br /><strong className="text-yellow-700">sabor de Angola<br /></strong> ao nível da arte.
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6">
            The king, seeing how much happier his subjects were, realized the error of
            his ways and repealed the joke tax.
          </p>
          <p className="text-lg mb-8">Casamentos de Destino & Galas: *Menus de degustação e serviço de alto nível para as celebrações mais memoráveis.</p>
          <Button size="lg">
            Explore o nosso Menu
          </Button>
        </div>
        <div className="flex item-center max-w-screen">
          <Carousel className="w-96 h-96 " loop>
            <CarouselContent>
              <CarouselItem>
                <img src={epicure} alt="" />
              </CarouselItem>
              <CarouselItem>
                <img src={epicure} alt="" />
              </CarouselItem>
              <CarouselItem>
                <img src={epicure} alt="" />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>

  )
}

export default HomePage
