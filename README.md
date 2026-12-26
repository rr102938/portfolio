# Portfolio

My personal site: projects, experience and how to reach me.

The page is one HTML file with no libraries. A short script, `build.js`, fills in the visitor stats address when the site is published. The demo at the top draws moving circles on a canvas and finds which ones touch in two ways:

- **Check every pair** compares each circle with every other one, which is n(n - 1) / 2 checks.
- **Use a grid** sorts circles into squares and only compares those in the same or neighboring squares. It finds the same collisions with far fewer checks.

Games use the same idea, called spatial partitioning, to keep the frame rate steady when a lot is on screen.

## See it live

[rohan-raigaga.vercel.app](https://rohan-raigaga.vercel.app)

## Contact

[LinkedIn](https://www.linkedin.com/in/rohan-raigaga)
