import { Button } from "@/components/ui/button";
import { CONTENT } from "@/app/constants";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Eye, Rocket, RocketIcon, Sparkles, User, Users } from 'lucide-react';
import StatsCard from "./stats-card";


const LiveBadge = () => {
    return (
        <Badge variant='outline' className="px-4 py-2 mb-8 text-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full
        rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-muted-foreground">{CONTENT.HERO_BADGE}</span>

        </Badge>

    )

}

const statsData = [
    {
        icon: Rocket, 
        value: `${CONTENT.STAT_CARD_1_TITLE}`,
        label: `${CONTENT.STAT_CARD_1_DESCRIPTION}`,
        hasBorder: false,

    }, 
    {
        icon: Users, 
        value: `${CONTENT.STAT_CARD_2_TITLE}`,
        label: `${CONTENT.STAT_CARD_2_DESCRIPTION}`,
        hasBorder: true,
    },
    {
        icon: Eye, 
        value: `${CONTENT.STAT_CARD_3_TITLE}`,
        label: `${CONTENT.STAT_CARD_3_DESCRIPTION}`, 
        hasBorder: false,
    },
]

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden
    
    bg-linear-to-b from-background via-background to-muted/20">
            <div className="wrapper">
                <div className="flex flex-col items-center justify-center lg:py-24 py-12 text-center">
                    <LiveBadge />
                    <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6 
                    max-w-5xl">{CONTENT.HERO_TITLE}</h1>
                    <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">{CONTENT.HERO_DESCRIPTION}</p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-16">

                        <Button size='lg' asChild className="text-base px-8 shadow-lg">

                            <Link href={`${CONTENT.HERO_BUTTON_1_HREF}`}>
                                <Sparkles className="size-5" />
                                {CONTENT.HERO_BUTTON_1}
                            </Link>

                        </Button>
                        <Button variant='secondary' size='lg' asChild className="text-base px-8 shadow-lg">
                            <Link href={`${CONTENT.HERO_BUTTON_2_HREF}`}>
                                {CONTENT.HERO_BUTTON_2}
                                <ArrowRight className="size-5" />
                            </Link>

                        </Button>
                        
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12
                    max-w-2xl w-full">
                    {
                        statsData.map((stat) => {
                            return (<StatsCard key={stat.label} {...stat}/>)    
                        })
                    }
                    </div>
                    
                </div>
                
            </div>

        </section>
    )
}
