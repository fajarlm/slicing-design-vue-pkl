<template>
  <section class="testimonials-container">
    <div class="testimonials-header">
      <h2 class="testimonials-title">What Our Clients Say</h2>
    </div>

    <div class="testimonials-grid">
      <div class="testimonial-card" v-for="item in testimonials" :key="item.id">
        <div class="stars-group">
          <span class="star-icon" v-for="n in item.stars" :key="n">&#9733;</span>
        </div>

        <p class="testimonial-quote">
          &ldquo;{{ item.text }}&rdquo;
        </p>

        <div class="testimonial-author">
          <img class="author-avatar" :src="item.avatar" :alt="item.name" />
          <div class="author-info">
            <h4 class="author-name">{{ item.name }}</h4>
            <p class="author-role">{{ item.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from "vue";

export default {
  name: "ClientTestimonials",
  setup() {
    const testimonials = ref([
      {
        id: 1,
        stars: 5,
        text: "TechNova helped us translate complex requirements into a scalable digital solution. Their structured approach made the process smooth and efficient.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
        name: "Alex R.",
        role: "Product Manager",
      },
      {
        id: 2,
        stars: 5,
        text: "Working with TechNova felt like partnering with an in-house team. Their technical expertise and attention to detail were exceptional.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
        name: "Michael T.",
        role: "Head of Engineering",
      },
      {
        id: 3,
        stars: 5,
        text: "The team understood our business goals and delivered a product that was both reliable and easy to scale. Communication was clear throughout the project.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
        name: "Sarah L.",
        role: "Startup Founder",
      },
    ]);

    return {
      testimonials,
    };
  },
};
</script>

<style lang="scss">
.testimonials-container {
  padding: 100px 0;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;

  .testimonials-header {
    text-align: center;
    margin-bottom: 60px;
    padding: 0 24px;

    .testimonials-title {
      font-family: 'Outfit', sans-serif;
      font-size: 38px;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
  }

  .testimonials-grid {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;

    .testimonial-card {
      background-color: #ffffff;
      border: 1px solid #f1f5f9;
      border-radius: 24px;
      padding: 36px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.3s ease;
      box-shadow: 1 8px 6px -1px black;
      
      &:nth-child(2){
         translate: 0px -10%;
      }

      .stars-group {
        display: flex;
        gap: 4px;
        margin-bottom: 24px;

        .star-icon {
          font-size: 24px;
          color: rgb(250, 196, 19);
        }
      }

      .testimonial-quote {
        font-family: 'Inter', sans-serif;
        font-size: 15px;
        line-height: 1.6;
        color: #475569;
        margin-bottom: 32px;
        flex-grow: 1;
      }

      .testimonial-author {
        display: flex;
        align-items: center;
        gap: 14px;

        .author-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }

        .author-info {
          display: flex;
          flex-direction: column;

          .author-name {
            font-family: 'Outfit', sans-serif;
            font-size: 15px;
            font-weight: 700;
            color: #0f172a;
            margin: 0;
          }

          .author-role {
            font-family: 'Inter', sans-serif;
            font-size: 12.5px;
            color: #64748b;
            margin: 2px 0 0 0;
          }
        }
      }
    }
  }
}

@media (min-width: 1440px) {
  .testimonials-container {
    .testimonials-grid {
      max-width: 1400px;
      gap: 40px;
    }
  }
}

@media (max-width: 1024px) {
  .testimonials-container {
    .testimonials-grid {
      gap: 24px;
      padding: 0 32px;
    }
  }
}

@media (max-width: 768px) {
  .testimonials-container {
    padding: 80px 0;

    .testimonials-header {
      margin-bottom: 40px;
      .testimonials-title {
        font-size: 32px;
      }
    }
    .testimonials-grid {
      grid-template-columns: 1fr;
      gap: 28px;
      padding: 0 24px;
    }
  }
}

@media (max-width: 480px) {
  .testimonials-container {
    padding: 60px 0;

    .testimonials-header {
      margin-bottom: 32px;
      padding: 0 16px;
      .testimonials-title {
        font-size: 26px;
      }
    }
    .testimonials-grid {
      padding: 0 16px;
      gap: 24px;

      .testimonial-card {
        padding: 24px;
        border-radius: 20px;

        .testimonial-quote {
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 24px;
        }

        .stars-group {
          margin-bottom: 16px;
        }
      }
    }
  }
}
</style>
