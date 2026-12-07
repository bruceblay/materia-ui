import * as React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Label,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  Toaster,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Window,
  createToaster,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

function AccordionDemo() {
  return (
    <Accordion defaultValue={['wep']} style={{ maxWidth: 460 }}>
      <AccordionItem value="wep">
        <AccordionTrigger>Weapons</AccordionTrigger>
        <AccordionContent>Buster Sword · Hardedge · Force Stealer</AccordionContent>
      </AccordionItem>
      <AccordionItem value="arm">
        <AccordionTrigger>Armor</AccordionTrigger>
        <AccordionContent>Bronze Bangle · Carbon Bangle · Crystal Bangle</AccordionContent>
      </AccordionItem>
      <AccordionItem value="acc">
        <AccordionTrigger>Accessories</AccordionTrigger>
        <AccordionContent>Power Wrist · Ribbon · Reflect Ring</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function AvatarDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18 }}>
      <Avatar size="sm">
        <AvatarImage src="/portraits/cloud.png" alt="Cloud" />
        <AvatarFallback>CL</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarImage src="/portraits/cait-sith.png" alt="Cait Sith" />
        <AvatarFallback>CS</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/portraits/barret.png" alt="Barret" />
        <AvatarFallback>BR</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>RD</AvatarFallback>
      </Avatar>
    </div>
  )
}

function BreadcrumbDemo() {
  return (
    <Window compact>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#menu" onClick={(e) => e.preventDefault()}>
              Menu
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#equip" onClick={(e) => e.preventDefault()}>
              Equip
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Weapon</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Window>
  )
}

function DropdownMenuDemo() {
  const [last, setLast] = React.useState('None')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <DropdownMenu onAction={setLast}>
        <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Sort By</DropdownMenuLabel>
          <DropdownMenuItem value="Field">Field</DropdownMenuItem>
          <DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
          <DropdownMenuItem value="Type">Type</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem value="Most">Most</DropdownMenuItem>
          <DropdownMenuItem value="Least" disabled>
            Least
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="docs-state-readout">Last action: {last}</div>
    </div>
  )
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>Inspect Item</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Phoenix Down</PopoverTitle>
        <PopoverDescription>Restores life to a fallen ally.</PopoverDescription>
        <PopoverClose>Close</PopoverClose>
      </PopoverContent>
    </Popover>
  )
}

function TableDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 500 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead>Effect</TableHead>
            <TableHead numeric>Qty</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Hi-Potion</TableCell>
            <TableCell>Restores 500 HP</TableCell>
            <TableCell numeric>52</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Phoenix Down</TableCell>
            <TableCell>Restores life</TableCell>
            <TableCell numeric>7</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Elixir</TableCell>
            <TableCell>Full HP &amp; MP</TableCell>
            <TableCell numeric>6</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Window>
  )
}

function TextareaDemo() {
  const [val, setVal] = React.useState('Sector 7 slums.\nMeet at Seventh Heaven.')
  return (
    <Window style={{ width: '100%', maxWidth: 440, display: 'grid', gap: 6 }}>
      <Label htmlFor="field-note">Field Note</Label>
      <Textarea
        id="field-note"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Write a message..."
      />
    </Window>
  )
}

function ToastDemo() {
  const [toaster] = React.useState(() => createToaster())
  React.useEffect(() => () => toaster.dismiss(), [toaster])
  return (
    <>
      <div style={{ display: 'flex', gap: 16 }}>
        <Button
          sound={false}
          onClick={() =>
            toaster('Received "Sniper CR" !', {
              description: 'Added to inventory.',
            })
          }
        >
          Show Toast
        </Button>
        <Button
          variant="ghost"
          sound={false}
          onClick={() =>
            toaster('Saved to FILE 01', {
              description: 'Rocket Launch Pad Area · 30:30',
              action: { label: 'OK', onAction: () => {} },
            })
          }
        >
          With Action
        </Button>
      </div>
      <Toaster toaster={toaster} />
    </>
  )
}

function TooltipDemo() {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <Tooltip>
        <TooltipTrigger render={<Button />}>Cure3</TooltipTrigger>
        <TooltipContent>Restores HP to all allies (MP: 64)</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" />}>PHS</TooltipTrigger>
        <TooltipContent>Party Hailing System</TooltipContent>
      </Tooltip>
    </div>
  )
}

function ToggleDemo() {
  const [modes, setModes] = React.useState(['restore'])
  return (
    <Window style={{ display: 'grid', gap: 14 }}>
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 4 }}>
          Magic Order (multi-toggle)
        </div>
        <ToggleGroup
          aria-label="Magic categories"
          multiple
          value={modes}
          onValueChange={setModes}
        >
          <Toggle value="restore">restore</Toggle>
          <Toggle value="attack">attack</Toggle>
          <Toggle value="indirect">indirect</Toggle>
        </ToggleGroup>
      </div>
      <div className="docs-state-readout">Active: {modes.join(', ') || 'none'}</div>
    </Window>
  )
}

export const NEW_BATCH_DOCS: DocEntry[] = [
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'components',
    description: 'Stacked collapsible bevel panels powered by @ui-sdk/react/accordion.',
    Preview: AccordionDemo,
    code: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@bruceblay/materia-ui'

<Accordion defaultValue={['wep']}>
  <AccordionItem value="wep">
    <AccordionTrigger>Weapons</AccordionTrigger>
    <AccordionContent>Buster Sword · Hardedge</AccordionContent>
  </AccordionItem>
</Accordion>`,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'components',
    description: 'Framed portrait box with crisp pixelated rendering and fallback initials (@ui-sdk/react/avatar).',
    Preview: AvatarDemo,
    code: `import { Avatar, AvatarImage, AvatarFallback } from '@bruceblay/materia-ui'

<Avatar>
  <AvatarImage src="/portraits/cloud.png" alt="Cloud" />
  <AvatarFallback>CL</AvatarFallback>
</Avatar>`,
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'components',
    description: 'Inline navigation trail with cyan chevron separators.',
    Preview: BreadcrumbDemo,
    code: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@bruceblay/materia-ui'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#">Menu</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Weapon</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'components',
    description: 'Floating overlapping FF7 action menu powered by @ui-sdk/react/menu.',
    Preview: DropdownMenuDemo,
    code: `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@bruceblay/materia-ui'

<DropdownMenu onAction={console.log}>
  <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="Field">Field</DropdownMenuItem>
    <DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'components',
    description: 'Anchored overlapping bevel window powered by @ui-sdk/react/popover.',
    Preview: PopoverDemo,
    code: `import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose } from '@bruceblay/materia-ui'

<Popover>
  <PopoverTrigger>Inspect Item</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Phoenix Down</PopoverTitle>
    <PopoverDescription>Restores life.</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>`,
  },
  {
    id: 'table',
    name: 'Table',
    category: 'components',
    description: 'Inventory and stat table with cyan headers, Reactor7 labels, and tabular bitmap numeric columns.',
    Preview: TableDemo,
    code: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@bruceblay/materia-ui'

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead numeric>Qty</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Hi-Potion</TableCell>
      <TableCell numeric>52</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'components',
    description: 'Multi-line text input with Name Entry ruled periwinkle lines (@ui-sdk/react/textarea).',
    Preview: TextareaDemo,
    code: `import { Textarea, Label } from '@bruceblay/materia-ui'

<Label htmlFor="note">Field Note</Label>
<Textarea id="note" placeholder="Write a message..." />`,
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'components',
    description: 'Timed floating field notification banner powered by @ui-sdk/react/toast.',
    Preview: ToastDemo,
    code: `import { Toaster, createToaster, Button } from '@bruceblay/materia-ui'

const toaster = createToaster()
<Button onClick={() => toaster('Received "Sniper CR" !')}>Show Toast</Button>
<Toaster toaster={toaster} />`,
  },
  {
    id: 'toggle',
    name: 'Toggle',
    category: 'components',
    description: 'Selectable inline toggle and ToggleGroup with gloved cursor indicator (@ui-sdk/react/toggle).',
    Preview: ToggleDemo,
    code: `import { Toggle, ToggleGroup } from '@bruceblay/materia-ui'

<ToggleGroup multiple defaultValue={['restore']}>
  <Toggle value="restore">restore</Toggle>
  <Toggle value="attack">attack</Toggle>
</ToggleGroup>`,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'components',
    description: 'Compact floating hint window on hover and focus (@ui-sdk/react/tooltip).',
    Preview: TooltipDemo,
    code: `import { Tooltip, TooltipTrigger, TooltipContent, Button } from '@bruceblay/materia-ui'

<Tooltip>
  <TooltipTrigger render={<Button />}>Cure3</TooltipTrigger>
  <TooltipContent>Restores HP to all allies</TooltipContent>
</Tooltip>`,
  },
]
