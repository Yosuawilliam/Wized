import Project from '../models/Project.js';
import Service from '../models/Service.js';

export const seedDatabase = async () => {
  try {
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log('[Seed] Seeding initial WIZED portfolio projects...');
      await Project.insertMany([
        {
          title: 'HAMMER FIGHT SERIES 3 / REKOR MURI 2026',
          client: 'HAMMER FIGHT',
          category: 'EVENT',
          tags: ['PRODUCTION', 'POST-PRODUCTION'],
          thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'Official production coverage and high-octane post-production for Hammer Fight Series 3, breaking the Rekor MURI 2026 with multi-cam live cinema capture.',
          year: '2026',
          rekorMuri: true,
          featured: true,
          order: 1
        },
        {
          title: 'BYD HAKA AUTO',
          client: 'BYD',
          category: 'EVENT',
          tags: ['VIDEO VISUAL', 'DOCUMENTATION'],
          thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'Sleek visual experience and brand launch documentation for BYD Haka Auto electric vehicle showcase in Indonesia.',
          year: '2025',
          featured: true,
          order: 2
        },
        {
          title: 'ALASAN MAKAN SOYJOY SAAT SAHUR',
          client: 'SOYJOY',
          category: 'COMMERCIAL',
          tags: ['PRODUCTION', 'POST-PRODUCTION'],
          thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'Commercial campaign highlighting nutritious sahur habits for SOYJOY, crafted with vibrant colors, macro food visuals, and relatable storytelling.',
          year: '2025',
          featured: true,
          order: 3
        },
        {
          title: 'PAHLAWAN ENERGI',
          client: 'PERTAMINA',
          category: 'CORPORATE',
          tags: ['PRODUCTION', 'POST-PRODUCTION'],
          thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'Cinematic corporate profile showcasing field engineers and unsung heroes powering national energy across Indonesia.',
          year: '2025',
          featured: true,
          order: 4
        },
        {
          title: 'TRAVELOKA XPERIENCE',
          client: 'TRAVELOKA',
          category: 'CONTENT',
          tags: ['BTS PRODUCTION', 'CAMPAIGN'],
          thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop',
          videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          description: 'Behind-the-scenes and digital content production for Traveloka Xperience lifestyle and destination discovery.',
          year: '2025',
          featured: true,
          order: 5
        }
      ]);
      console.log('[Seed] Portfolio projects seeded successfully.');
    }

    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      console.log('[Seed] Seeding production services catalogue...');
      await Service.insertMany([
        {
          code: 'COMMERCIAL',
          title: 'COMMERCIAL PRODUCTION',
          subtitle: 'TV Commercial, Digital Commercial, Campaign Direction',
          description: 'High-end TVCs and digital brand commercials engineered to captivate audiences and elevate brand prestige.',
          iconName: 'Tv',
          features: ['TV Commercials', 'Digital Campaign', 'Creative Direction', 'Color Grading'],
          order: 1
        },
        {
          code: 'CONTENT',
          title: 'CONTENT PRODUCTION',
          subtitle: 'Social Media Content, Content Production, Social Media Dev',
          description: 'Dynamic short-form and viral content built tailored for YouTube, Instagram Reels, and TikTok.',
          iconName: 'Smartphone',
          features: ['Reels & Shorts', 'Brand Social Content', 'Monthly Retainer', 'Motion Graphics'],
          order: 2
        },
        {
          code: 'EVENT',
          title: 'EVENT PRODUCTION',
          subtitle: 'Event Coverage, Aftermovie, Live Visual Support, Multicam Setup',
          description: 'Comprehensive live cinema multicam capturing for concerts, automotive launches, and sports tournaments.',
          iconName: 'Video',
          features: ['Live Streaming', 'Multicam Switching', 'Event Aftermovie', 'Stage LED Visuals'],
          order: 3
        },
        {
          code: 'FILM_DOC',
          title: 'FILM & DOCUMENTARY',
          subtitle: 'Short / Feature Film, Web-Series, Documentary Production',
          description: 'Compelling narrative films, web series, and investigative documentaries crafted with cinematic depth.',
          iconName: 'Clapperboard',
          features: ['Scriptwriting & Concept', 'Feature Length', 'Festival Distribution', 'Sound Design'],
          order: 4
        },
        {
          code: 'CORPORATE',
          title: 'CORPORATE / PROFILE',
          subtitle: 'Company Profile, Internal Branding, Organization Video',
          description: 'Impactful corporate profile films that convey company vision, executive leadership, and ESG commitments.',
          iconName: 'Briefcase',
          features: ['Company Overview', 'Investor Pitch Reels', 'Safety & Training Videos', 'Executive Interviews'],
          order: 5
        },
        {
          code: 'KOL',
          title: 'KOL COLLABORATION',
          subtitle: 'Branded Storytelling with KOL, Talent Management',
          description: 'Seamless integration between top tier Key Opinion Leaders, influencers, and high production value filming.',
          iconName: 'UserCheck',
          features: ['Influencer Integration', 'Talent Casting', 'Creative Scripts', 'Multi-Platform Distribution'],
          order: 6
        },
        {
          code: 'ANIMATION',
          title: 'ANIMATION',
          subtitle: '2D & 3D Animation, Motion / Visual Content',
          description: 'Bespoke 2D/3D motion design, CGI product renders, and visual effects to visualize complex concepts.',
          iconName: 'Sparkles',
          features: ['3D Product Render', 'Character Animation', 'VFX Compositing', 'Title Sequences'],
          order: 7
        }
      ]);
      console.log('[Seed] Production services catalogue seeded successfully.');
    }
  } catch (error) {
    console.error('[Seed] Database seeding error:', error);
  }
};
