<template>
  <div>
    <Navbar :navbar-menu="navbarMenu" />

    <main class="page-wrapper">
      <Hero />

      <WhyChooseUs />

      <StrategyMeetsTech />

      <Testimonials />
    </main>

    <Footer />
  </div>
  <div class="btn-contact">
    <RouterLink to="/contact" class="">Contact Us</RouterLink>
  </div>
</template>

<script>
import Navbar from "@/components/Navbar.vue";
import Hero from "@/components/Hero.vue";
import WhyChooseUs from "@/components/WhyChooseUs.vue";
import StrategyMeetsTech from "@/components/StrategyMeetsTech.vue";
import Testimonials from "@/components/Testimonials.vue";
import Footer from "@/components/Footer.vue";
import { ref } from "vue";

export default {
  name: "LandingPage",
  components: {
    Navbar,
    Hero,
    WhyChooseUs,
    StrategyMeetsTech,
    Testimonials,
    Footer,
  },

  setup() {
    // Navbar menu data
    const navbarMenu = ref([
      {
        id: "About Us",
        label: "About Us",
        route: "/",
      },
      {
        id: "services",
        label: "Services",
        route: "/services",
      },
      {
        id: "Blog",
        label: "Blog",
        route: "/blog",
      },
      {
        id: "contact",
        label: "Contact",
        route: "/contact",
      },
    ]);

    return {
      navbarMenu,
    };
  },
};
</script>

<style lang="scss">
// Main wrapper layout
.page-wrapper {
  width: 100%;
  background-color: #ffffff;
}

.btn-contact {
  display: none;

  @media (max-width: 767px) {
    display: flex;
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 999;

    align-items: center;
    justify-content: center;

    background-color: #1e6ffd;
    color: #ffffff;

    font-family: "Outfit", sans-serif;
    font-size: 12px;
    font-weight: 600;

    padding: 10px 18px;
    border-radius: 9999px;

    text-decoration: none;
    cursor: pointer;

    transition: all 0.3s ease;

    box-shadow:
      0 4px 6px -1px rgba(30, 111, 253, 0.1),
      0 2px 4px -1px rgba(30, 111, 253, 0.06);

    &:hover {
      background-color: #1656c9;
      transform: translateY(-2px);
      box-shadow:
        0 10px 15px -3px rgba(30, 111, 253, 0.25),
        0 4px 6px -2px rgba(30, 111, 253, 0.05);
    }

    &:active {
      transform: translateY(0);
    }
  }
}
</style>
