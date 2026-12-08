import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <div className="bg-[#162318] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex flex-col sm:flex-row items-center justify-between gap-[24px] sm:gap-0 p-[24px] md:p-[32px] lg:p-[40px] relative w-full">
          <Image
            src="/logos/light-green-roundi-logo.svg"
            alt="Roundi Logo"
            width={236}
            height={67}
            className="h-[42px] md:h-[54px] lg:h-[67px] w-auto"
          />
          <div className="hidden h-[42px] md:h-[54px] lg:h-[67px] overflow-clip relative shrink-0 w-[148px] md:w-[190px] lg:w-[236px]">
            <div className="absolute bottom-[-0.01%] left-0 right-[71.07%] top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69 67">
                <g id="Group">
                  <path
                    d="M64.9486 9.78008L58.5336 6.5492C56.2466 5.4024 53.4546 5.4024 51.1526 6.5492L23.8456 19.8376C22.1656 20.698 20.1606 20.698 18.4656 19.8376L20.3256 18.9772C22.0056 18.1012 24.0106 18.1012 25.6756 18.9772L53.0126 32.2656C55.2996 33.4124 58.0916 33.4124 60.3636 32.2656L64.9336 29.9392L64.9486 9.78008Z"
                    fill="url(#paint0_linear_2_306)"
                  />
                  <g id="Group_2">
                    <path
                      d="M34.283 10.3078C34.403 10.6678 34.658 10.9858 34.998 11.1718C35.338 11.3578 35.738 11.4058 36.113 11.2998L50.009 7.2118C50.384 7.1058 50.713 6.8698 50.913 6.5518C51.113 6.2338 51.169 5.8588 51.063 5.4988C50.943 5.1388 50.688 4.8208 50.348 4.6348C50.008 4.4488 49.608 4.4008 49.233 4.5068L35.337 8.5948C34.962 8.7008 34.633 8.9368 34.433 9.2548C34.233 9.5728 34.177 9.9478 34.283 10.3078Z"
                      fill="var(--fill-0, #C8E298)"
                    />
                    <path
                      d="M38.282 1.88146C38.402 2.24146 38.657 2.55946 38.997 2.74546C39.337 2.93146 39.737 2.97946 40.112 2.87346L45.442 1.37146C45.817 1.26546 46.146 1.02946 46.346 0.711458C46.546 0.393458 46.602 0.0184585 46.496 -0.341542C46.376 -0.701542 46.121 -1.01954 45.781 -1.20554C45.441 -1.39154 45.041 -1.43954 44.666 -1.33354L41.482 -0.45754L39.336 0.171458C38.961 0.277458 38.632 0.513458 38.432 0.831458C38.232 1.14946 38.176 1.52446 38.282 1.88446V1.88146Z"
                      fill="var(--fill-0, #C8E298)"
                    />
                  </g>
                  <path
                    d="M3.32694 57.2205L9.74194 60.4513C12.0289 61.5981 14.8209 61.5981 17.1229 60.4513L44.4299 47.1629C46.1099 46.3025 48.1149 46.3025 49.8099 47.1629L47.9499 48.0233C46.2699 48.8993 44.2649 48.8993 42.5999 48.0233L15.2629 34.7349C12.9759 33.5881 10.1839 33.5881 7.88194 34.7349L3.31194 37.0613L3.32694 57.2205Z"
                    fill="url(#paint1_linear_2_306)"
                  />
                  <g id="Group_3">
                    <path
                      d="M33.993 56.6931C33.873 57.0531 33.618 57.3711 33.278 57.5571C32.938 57.7431 32.538 57.7911 32.163 57.6851L18.267 53.5971C17.892 53.4911 17.563 53.2551 17.363 52.9371C17.163 52.6191 17.107 52.2441 17.213 51.8841C17.333 51.5241 17.588 51.2061 17.928 51.0201C18.268 50.8341 18.668 50.7861 19.043 50.8921L32.939 54.9801C33.314 55.0861 33.643 55.3221 33.843 55.6401C34.043 55.9581 34.099 56.3331 33.993 56.6931Z"
                      fill="var(--fill-0, #C8E298)"
                    />
                    <path
                      d="M29.994 65.1187C29.874 65.4787 29.619 65.7967 29.279 65.9827C28.939 66.1687 28.539 66.2167 28.164 66.1107L22.834 64.6087C22.459 64.5027 22.13 64.2667 21.93 63.9487C21.73 63.6307 21.674 63.2557 21.78 62.8957C21.9 62.5357 22.155 62.2177 22.495 62.0317C22.835 61.8457 23.235 61.7977 23.61 61.9037L26.794 62.7797L28.94 62.1477C29.315 62.0417 29.644 62.2777 29.844 62.5957C30.044 62.9137 30.1 63.2887 29.994 63.6487V65.1187Z"
                      fill="var(--fill-0, #C8E298)"
                    />
                  </g>
                </g>
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_306" x1="64.9486" x2="20.1458" y1="12.0346" y2="12.0346">
                    <stop stopColor="#C8E298" />
                    <stop offset="0.16" stopColor="#C8E298" />
                    <stop offset="0.22" stopColor="#C8E298" stopOpacity="0.91" />
                    <stop offset="0.34" stopColor="#C8E298" stopOpacity="0.69" />
                    <stop offset="0.51" stopColor="#C8E298" stopOpacity="0.33" />
                    <stop offset="0.65" stopColor="#C8E298" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_2_306" x1="3.32694" x2="48.1297" y1="54.9661" y2="54.9661">
                    <stop stopColor="#C8E298" />
                    <stop offset="0.16" stopColor="#C8E298" />
                    <stop offset="0.22" stopColor="#C8E298" stopOpacity="0.91" />
                    <stop offset="0.34" stopColor="#C8E298" stopOpacity="0.69" />
                    <stop offset="0.51" stopColor="#C8E298" stopOpacity="0.33" />
                    <stop offset="0.65" stopColor="#C8E298" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="absolute bottom-[23.01%] left-[33.17%] right-0 top-[15.7%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 158 42">
                <g id="Group">
                  <path
                    d="M0.849956 40.4899V14.7699C0.849956 13.6619 1.07196 12.6379 1.51596 11.6979C1.97496 10.7579 2.61996 9.98094 3.44996 9.36894C4.27996 8.74194 5.25796 8.42794 6.38396 8.42794C7.57196 8.42794 8.57796 8.74194 9.40796 9.36894C10.253 9.98094 10.898 10.7579 11.342 11.6979C11.786 12.6379 12.008 13.6619 12.008 14.7699V40.4899H0.849956Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                  <path
                    d="M31.8144 41.2299C29.5494 41.2299 27.5154 40.7179 25.7124 39.6939C23.9254 38.6539 22.4904 37.2219 21.4074 35.3979C20.3404 33.5579 19.8074 31.4339 19.8074 29.0259C19.8074 26.6179 20.3404 24.5019 21.4074 22.6779C22.4904 20.8379 23.9254 19.4059 25.7124 18.3819C27.5154 17.3579 29.5494 16.8459 31.8144 16.8459C34.0794 16.8459 36.0974 17.3579 37.8684 18.3819C39.6554 19.4059 41.0904 20.8379 42.1734 22.6779C43.2564 24.5019 43.7974 26.6179 43.7974 29.0259C43.7974 31.4339 43.2564 33.5579 42.1734 35.3979C41.0904 37.2219 39.6554 38.6539 37.8684 39.6939C36.0974 40.7179 34.0794 41.2299 31.8144 41.2299ZM31.8144 33.1099C32.7384 33.1099 33.5444 32.8699 34.2324 32.3899C34.9364 31.9099 35.4804 31.2739 35.8644 30.4819C36.2644 29.6899 36.4644 28.8139 36.4644 27.8539V30.4659C36.4644 29.5059 36.2644 28.6299 35.8644 27.8379C35.4804 27.0459 34.9364 26.4099 34.2324 25.9299C33.5444 25.4499 32.7384 25.2099 31.8144 25.2099C30.8904 25.2099 30.0684 25.4499 29.3484 25.9299C28.6604 26.4099 28.1164 27.0459 27.7164 27.8379C27.3164 28.6299 27.1164 29.5059 27.1164 30.4659V27.8539C27.1164 28.8139 27.3164 29.6899 27.7164 30.4819C28.1164 31.2739 28.6604 31.9099 29.3484 32.3899C30.0684 32.8699 30.8904 33.1099 31.8144 33.1099Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                  <path
                    d="M63.0228 41.2299C60.7738 41.2299 58.7718 40.7179 56.0168 39.6939C54.2458 38.6539 52.8428 37.2219 51.0078 35.3979C50.0358 33.5579 49.5498 31.4339 49.5498 29.0259V18.0339H60.9688V29.0259C60.9688 30.1499 61.2348 31.0419 61.7668 31.7019C62.3148 32.3459 63.0388 32.6679 63.9388 32.6679C64.6748 32.6679 65.3188 32.4739 65.8708 32.0859C66.4228 31.6979 66.8228 31.1299 67.0708 30.3819V18.0339H78.4898V40.4899H67.2108V36.0699L69.2128 37.2859C68.2888 38.6859 67.0988 39.7699 65.6428 40.5379C64.1868 41.2899 62.6588 41.6659 61.0588 41.6659L63.0228 41.2299Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                  <path
                    d="M98.4576 40.4899V29.0419C98.4576 27.9339 98.1916 27.0419 97.6596 26.3659C97.1436 25.6739 96.4196 25.3279 95.4876 25.3279C94.7196 25.3279 94.0756 25.5219 93.5556 25.9099C93.0356 26.2979 92.6356 26.8659 92.3556 27.6139V40.4899H80.9366V18.0339H92.2156V22.4539L90.2136 21.2379C91.1376 19.8379 92.3276 18.7539 93.7836 17.9859C95.2396 17.2019 96.7676 16.8099 98.3676 16.8099C100.617 16.8099 102.619 17.3299 104.375 18.3699C106.131 19.3939 107.518 20.8219 108.535 22.6539C109.552 24.4699 110.061 26.5619 110.061 28.9299V40.4899H98.4576Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                  <path
                    d="M128.301 41.2299C126.341 41.2299 124.501 40.9179 122.781 40.2939C121.077 39.6539 119.671 38.7459 118.563 37.5699C117.455 36.3779 116.817 34.9619 116.619 33.3219H127.647C127.751 33.9299 128.071 34.4339 128.607 34.8339C129.159 35.2339 129.807 35.4339 130.551 35.4339C131.279 35.4339 131.859 35.2939 132.291 35.0139C132.739 34.7339 132.963 34.3619 132.963 33.8979C132.963 33.4499 132.771 33.1219 132.387 32.9139C131.987 32.6899 131.299 32.4819 130.323 32.2899L126.213 31.4819C123.571 30.9619 121.527 29.9779 120.081 28.5299C118.635 27.0659 117.911 25.2339 117.911 23.0339C117.911 21.4739 118.311 20.0499 119.111 18.7619C119.927 17.4739 121.103 16.4419 122.639 15.6659C124.191 14.8739 126.039 14.4779 128.183 14.4779C131.175 14.4779 133.607 15.2059 135.479 16.6619C137.367 18.1019 138.487 20.1379 138.839 22.7699H128.571C128.423 22.1139 128.103 21.5939 127.615 21.2059C127.143 20.8179 126.551 20.6239 125.839 20.6239C125.183 20.6239 124.663 20.7639 124.279 21.0439C123.895 21.3079 123.703 21.6679 123.703 22.1239C123.703 22.4679 123.847 22.7459 124.135 22.9579C124.423 23.1539 125.007 23.3399 125.887 23.5079L130.013 24.3399C132.679 24.8439 134.751 25.8359 136.229 27.3159C137.723 28.7959 138.471 30.6679 138.471 32.9319C138.471 34.5079 138.055 35.9479 137.223 37.2519C136.407 38.5399 135.207 39.5719 133.623 40.3479C132.055 41.1079 130.295 41.4879 128.343 41.4879L128.301 41.2299Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                  <path
                    d="M141.771 11.3879V0.0859222H153.19V11.3879H141.771ZM141.771 40.4899V18.0339H153.19V40.4899H141.771Z"
                    fill="var(--fill-0, #C8E298)"
                  />
                </g>
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-[24px] gap-y-[12px] sm:px-[24px] font-sans font-medium text-[15px] md:text-[17px] text-white">
            <Link href="/contact" className="hover:opacity-70 transition-opacity">
              Contact
            </Link>
            <Link href="/blog" className="hover:opacity-70 transition-opacity">
              Blog
            </Link>
            <Link href="/privacy" className="hover:opacity-70 transition-opacity">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:opacity-70 transition-opacity">
              Terms &amp; Conditions
            </Link>
          </div>
          <div className="content-stretch flex flex-row gap-[16px] sm:gap-[28px] md:gap-[34px] lg:gap-[38px] items-center relative shrink-0">
            <p className="font-sans font-medium leading-none not-italic relative shrink-0 text-[15px] sm:text-[17px] md:text-[19px] lg:text-[21px] text-nowrap text-white tracking-[-0.42px] whitespace-pre">
              Follow us
            </p>
            <div className="content-stretch flex gap-[14px] sm:gap-[18px] md:gap-[22px] lg:gap-[26px] items-center relative shrink-0">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/RoundiAfrica"
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 size-[24px] sm:size-[28px] md:size-[32px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/social-icons/Facebook - Negative.svg"
                  alt="Facebook"
                  width={32}
                  height={32}
                  className="size-full"
                />
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/getroundi/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 size-[24px] sm:size-[28px] md:size-[32px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/social-icons/Instagram - Negative.svg"
                  alt="Instagram"
                  width={32}
                  height={32}
                  className="size-full"
                />
              </a>
              {/* LinkedIn */}
              <a
                href="https://linkedin.com/company/roundi"
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 size-[24px] sm:size-[28px] md:size-[32px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/social-icons/LinkedIn - Negative.svg"
                  alt="LinkedIn"
                  width={32}
                  height={32}
                  className="size-full"
                />
              </a>
              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@getroundi"
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 size-[24px] sm:size-[28px] md:size-[32px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/social-icons/TikTok - Negative.svg"
                  alt="TikTok"
                  width={32}
                  height={32}
                  className="size-full"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
