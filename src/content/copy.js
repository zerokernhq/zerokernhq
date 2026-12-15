export const tagline = 'Odd ideas welcome'
export const intro =
  "We're ZeroKernHQ, an independent studio that takes the group chat a little too seriously"
export const story = [
  'Someone drops a half-formed idea into the chat. By morning there’s a rough version, a name nobody likes, and a very long argument about one tiny detail.',
  'That’s how we like to work at ZeroKernHQ. We start from scratch, find the one part worth keeping, and put an early version in front of people. If you’ve got an idea you keep coming back to, we’d love to hear it.'
]
export const crew = [
  {
    name: 'Pip',
    role: 'Head of loose ends',
    alt: 'Two blue furry eyestalks peering around a corner',
    line: 'One eye on the brief, the other six tabs deep',
    bio: 'Pip once went looking for a better shade of blue and came back with a map of the ocean floor. We still use that blue. We also have some thoughts about the ocean floor.'
  },
  {
    name: 'Fizz',
    role: 'First draft department',
    alt: 'A spiky orange creature looking up with a deadpan expression',
    line: 'Usually halfway done before we agree to start',
    bio: 'Fizz was supposed to be a small mark in the corner of this page. Then came the hair. Then the eyes. By the time we saw the first draft, Fizz had moved into the logo.'
  },
  {
    name: 'Mote',
    role: 'Final inspection',
    alt: 'A shaggy black creature with three watchful eyes',
    line: 'Can spot a crooked letter from across the room',
    bio: 'Mote has three eyes and still sits two inches from the screen. The first two check the details. The third watches your face to see if the joke landed.'
  }
].map((c) => ({ ...c, id: c.name.toLowerCase() }))
