import arrowRight from '@phosphor-icons/core/regular/arrow-right.svg?raw';
import arrowUpRight from '@phosphor-icons/core/regular/arrow-up-right.svg?raw';
import bookOpenText from '@phosphor-icons/core/regular/book-open-text.svg?raw';
import calendarBlank from '@phosphor-icons/core/regular/calendar-blank.svg?raw';
import caretDown from '@phosphor-icons/core/regular/caret-down.svg?raw';
import chalkboardTeacher from '@phosphor-icons/core/regular/chalkboard-teacher.svg?raw';
import chatCircleDots from '@phosphor-icons/core/regular/chat-circle-dots.svg?raw';
import deviceMobile from '@phosphor-icons/core/regular/device-mobile.svg?raw';
import downloadSimple from '@phosphor-icons/core/regular/download-simple.svg?raw';
import envelopeSimple from '@phosphor-icons/core/regular/envelope-simple.svg?raw';
import facebookLogo from '@phosphor-icons/core/regular/facebook-logo.svg?raw';
import flask from '@phosphor-icons/core/regular/flask.svg?raw';
import globe from '@phosphor-icons/core/regular/globe.svg?raw';
import graduationCap from '@phosphor-icons/core/regular/graduation-cap.svg?raw';
import handHeart from '@phosphor-icons/core/regular/hand-heart.svg?raw';
import instagramLogo from '@phosphor-icons/core/regular/instagram-logo.svg?raw';
import list from '@phosphor-icons/core/regular/list.svg?raw';
import mapPin from '@phosphor-icons/core/regular/map-pin.svg?raw';
import phone from '@phosphor-icons/core/regular/phone.svg?raw';
import playCircle from '@phosphor-icons/core/regular/play-circle.svg?raw';
import question from '@phosphor-icons/core/regular/question.svg?raw';
import scales from '@phosphor-icons/core/regular/scales.svg?raw';
import smiley from '@phosphor-icons/core/regular/smiley.svg?raw';
import student from '@phosphor-icons/core/regular/student.svg?raw';
import usersThree from '@phosphor-icons/core/regular/users-three.svg?raw';
import whatsappLogo from '@phosphor-icons/core/regular/whatsapp-logo.svg?raw';
import x from '@phosphor-icons/core/regular/x.svg?raw';
import youtubeLogo from '@phosphor-icons/core/regular/youtube-logo.svg?raw';
import brandFacebook from '@tabler/icons/outline/brand-facebook.svg?raw';
import brandInstagram from '@tabler/icons/outline/brand-instagram.svg?raw';
import brandWhatsapp from '@tabler/icons/outline/brand-whatsapp.svg?raw';

export const icons = {
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'whatsapp-logo': whatsappLogo,
  'envelope-simple': envelopeSimple,
  phone: phone,
  'map-pin': mapPin,
  'hand-heart': handHeart,
  'instagram-logo': instagramLogo,
  'facebook-logo': facebookLogo,
  list: list,
  x: x,
  'users-three': usersThree,
  student: student,
  'chalkboard-teacher': chalkboardTeacher,
  'book-open-text': bookOpenText,
  flask: flask,
  'download-simple': downloadSimple,
  'play-circle': playCircle,
  'calendar-blank': calendarBlank,
  'caret-down': caretDown,
  globe: globe,
  'graduation-cap': graduationCap,
  'chat-circle-dots': chatCircleDots,
  smiley: smiley,
  'device-mobile': deviceMobile,
  scales: scales,
  question: question,
  'youtube-logo': youtubeLogo,
  'brand-facebook': brandFacebook,
  'brand-instagram': brandInstagram,
  'brand-whatsapp': brandWhatsapp,
} as const;

export type IconName = keyof typeof icons;
