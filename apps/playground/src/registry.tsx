import * as React from 'react'
import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CharacterCard,
  Checkbox,
  Command,
  CommandItem,
  Counter,
  Dialog,
  DialogBox,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Gauge,
  Input,
  Label,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  Switch,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
  Window,
} from '@materia-ui/react'

export interface DocEntry {
  id: string
  name: string
  category: 'components' | 'demos'
  description: string
  code: string
  Preview: React.FC
}

function AlertDemo() {
  return (
    <div style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 460 }}>
      <Alert>
        <AlertTitle>Item Acquired</AlertTitle>
        <AlertDescription>Received "Sniper CR" !</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Low HP</AlertTitle>
        <AlertDescription>Cloud's HP is below 25%.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Game over......</AlertTitle>
        <AlertDescription>All party members have fallen.</AlertDescription>
      </Alert>
    </div>
  )
}

function AlertDialogDemo() {
  const [result, setResult] = React.useState('Waiting for action...')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <AlertDialog>
        <AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
          <AlertDialogDescription>
            FILE 01 (Rocket Launch Pad Area, 30:30) will be replaced.
          </AlertDialogDescription>
          <div style={{ display: 'flex', gap: 18 }}>
            <AlertDialogAction onClick={() => setResult('Saved to FILE 01.')}>
              Yes
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => setResult('Cancelled.')}>
              No
            </AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <div className="docs-state-readout">Status: {result}</div>
    </div>
  )
}

function BadgeDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Badge>Status</Badge>
      <Badge variant="cyan">FILE 01</Badge>
      <Badge variant="yellow">LIMIT READY</Badge>
      <Badge variant="destructive">KO</Badge>
    </div>
  )
}

function ButtonDemo() {
  const [clicks, setClicks] = React.useState(0)
  return (
    <div style={{ display: 'grid', gap: 16, placeItems: 'center' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <Button onClick={() => setClicks((c) => c + 1)}>Confirm</Button>
        <Button variant="ghost" onClick={() => setClicks((c) => c + 1)}>
          Ghost Action
        </Button>
        <Button variant="destructive" onClick={() => setClicks((c) => c + 1)}>
          Escape
        </Button>
        <Button disabled>Save</Button>
      </div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <Button size="sm">Small</Button>
        <Button size="md">Default</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="docs-state-readout">Clicks: {clicks}</div>
    </div>
  )
}

function CardDemo() {
  return (
    <Card style={{ width: '100%', maxWidth: 440 }}>
      <CardHeader>
        <div>
          <CardTitle>General Store</CardTitle>
          <CardDescription>What would you like to buy?</CardDescription>
        </div>
        <Badge variant="cyan">47957 G</Badge>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="mako-stat-row">
          <span>Potion</span>
          <span className="mako-num">50</span>
        </div>
        <div className="mako-stat-row">
          <span>Phoenix Down</span>
          <span className="mako-num">300</span>
        </div>
        <div className="mako-stat-row">
          <span>Tent</span>
          <span className="mako-num">500</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Buy</Button>
        <Button variant="ghost">Sell</Button>
      </CardFooter>
    </Card>
  )
}

function CheckboxDemo() {
  const [allLinked, setAllLinked] = React.useState(true)
  const [autoSave, setAutoSave] = React.useState(false)
  return (
    <Window style={{ display: 'grid', gap: 12, minWidth: 320 }}>
      <Checkbox checked={allLinked} onCheckedChange={setAllLinked}>
        Link All Materia
      </Checkbox>
      <Checkbox checked={autoSave} onCheckedChange={setAutoSave}>
        Auto-arrange Inventory
      </Checkbox>
      <Checkbox disabled>Master Command (Locked)</Checkbox>
    </Window>
  )
}

function CommandDemo() {
  const [picked, setPicked] = React.useState<string | null>('item')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <Window compact style={{ width: 200, paddingLeft: 18 }}>
        <Command
          aria-label="Main Menu"
          value={picked}
          onValueChange={setPicked}
        >
          <CommandItem value="item">Item</CommandItem>
          <CommandItem value="magic">Magic</CommandItem>
          <CommandItem value="materia">Materia</CommandItem>
          <CommandItem value="equip">Equip</CommandItem>
          <CommandItem value="status">Status</CommandItem>
          <CommandItem value="save" disabled>
            Save
          </CommandItem>
        </Command>
      </Window>
      <div className="docs-state-readout">
        Selected: {picked ?? 'none'} (use ↑ / ↓ + Enter)
      </div>
    </div>
  )
}

function DialogDemo() {
  return (
    <div style={{ display: 'grid', gap: 20, placeItems: 'center', width: '100%', maxWidth: 460 }}>
      <Dialog>
        <DialogTrigger>Open Inn Dialog</DialogTrigger>
        <DialogContent>
          <DialogTitle>Innkeeper</DialogTitle>
          <DialogDescription>
            "...Welcome. It's 100 gil a night......"
          </DialogDescription>
          <div style={{ display: 'flex', gap: 18 }}>
            <DialogClose>Spend the night.</DialogClose>
            <DialogClose>Don't stay.</DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <DialogBox
        speaker="Field Message"
        text="Received 'Sniper CR' ! Click to skip typewriter."
        typewriter
        style={{ width: '100%' }}
      />
    </div>
  )
}

function InputDemo() {
  const [name, setName] = React.useState('Cloud')
  return (
    <div style={{ display: 'grid', gap: 0, width: '100%', maxWidth: 460 }}>
      <Window compact>
        <Label htmlFor="hero-name" style={{ color: 'var(--mako-ink)', margin: 0 }}>
          Please enter a name.
        </Label>
      </Window>
      <Window style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '14px 20px' }}>
        <div className="mako-portrait" style={{ width: 74, height: 82, flexShrink: 0 }}>
          <img src="/portraits/cloud.png" alt="Cloud" />
        </div>
        <div style={{ flex: 1 }}>
          <Input
            id="hero-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>
      </Window>
    </div>
  )
}

function ProgressDemo() {
  const [val, setVal] = React.useState(68)
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 420 }}>
      <Window style={{ display: 'grid', gap: 14 }}>
        <Gauge variant="hp" label="HP" value={Math.round((val / 100) * 2345)} max={2345} />
        <Gauge variant="mp" label="MP" value={Math.round((val / 100) * 559)} max={559} />
        <Progress variant="exp" label="next level" value={val} />
        <Progress variant="limit" label="Limit" value={val} />
        <Progress variant="atb" label="TIME" value={val} />
      </Window>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <Button size="sm" onClick={() => setVal((v) => Math.max(0, v - 20))}>
          -20%
        </Button>
        <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 20))}>
          +20%
        </Button>
      </div>
    </div>
  )
}

function RadioGroupDemo() {
  const [atb, setAtb] = React.useState('recommended')
  const [slot, setSlot] = React.useState('slot1')
  return (
    <Window style={{ display: 'grid', gap: 20, minWidth: 380 }}>
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 6 }}>
          ATB Mode
        </div>
        <RadioGroup
          aria-label="ATB Mode"
          orientation="horizontal"
          value={atb}
          onValueChange={setAtb}
        >
          <RadioGroupItem value="active">Active</RadioGroupItem>
          <RadioGroupItem value="recommended">Recommended</RadioGroupItem>
          <RadioGroupItem value="wait">Wait</RadioGroupItem>
        </RadioGroup>
      </div>
      <Separator />
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 6 }}>
          Memory Card
        </div>
        <RadioGroup aria-label="Memory Slot" value={slot} onValueChange={setSlot}>
          <RadioGroupItem value="slot1">SLOT 1</RadioGroupItem>
          <RadioGroupItem value="slot2">SLOT 2</RadioGroupItem>
        </RadioGroup>
      </div>
    </Window>
  )
}

function SelectDemo() {
  const [sort, setSort] = React.useState<string | null>('field')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <Select value={sort} onValueChange={setSort}>
        <SelectTrigger aria-label="Arrange items by">
          <SelectValue placeholder="Arrange..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="customize">Customize</SelectItem>
          <SelectItem value="field">Field</SelectItem>
          <SelectItem value="battle">Battle</SelectItem>
          <SelectItem value="throw">Throw</SelectItem>
          <SelectItem value="type">Type</SelectItem>
          <SelectItem value="name">Name</SelectItem>
          <SelectItem value="most">Most</SelectItem>
          <SelectItem value="least">Least</SelectItem>
        </SelectContent>
      </Select>
      <div className="docs-state-readout">Selected: {sort}</div>
    </div>
  )
}

function SeparatorDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 460, display: 'grid', gap: 8 }}>
      <div>Gained gil and item(s).</div>
      <Separator />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 14, alignItems: 'center' }}>
        <div className="mako-stat-row">
          <span>Gained gil</span>
          <span className="mako-num">625G</span>
        </div>
        <Separator orientation="vertical" />
        <div className="mako-stat-row">
          <span>Gil</span>
          <span className="mako-num">67256G</span>
        </div>
      </div>
    </Window>
  )
}

function SliderDemo() {
  const [battleSpeed, setBattleSpeed] = React.useState(52)
  const [msgSpeed, setMsgSpeed] = React.useState(70)
  return (
    <Window style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 520 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 12, alignItems: 'center' }}>
        <span className="mako-label--regular">Battle speed</span>
        <Slider
          aria-label="Battle speed"
          minLabel="Fast"
          maxLabel="Slow"
          value={battleSpeed}
          onValueChange={setBattleSpeed}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 12, alignItems: 'center' }}>
        <span className="mako-label--regular">Field message</span>
        <Slider
          aria-label="Field message speed"
          minLabel="Fast"
          maxLabel="Slow"
          value={msgSpeed}
          onValueChange={setMsgSpeed}
        />
      </div>
      <div className="docs-state-readout">
        Battle: {battleSpeed} · Field message: {msgSpeed}
      </div>
    </Window>
  )
}

function SwitchDemo() {
  const [stereo, setStereo] = React.useState(true)
  const [memory, setMemory] = React.useState(false)
  return (
    <Window style={{ display: 'grid', gap: 12, minWidth: 360 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center' }}>
        <span className="mako-label--regular">Sound</span>
        <Switch
          aria-label="Sound"
          offLabel="Mono"
          onLabel="Stereo"
          checked={stereo}
          onCheckedChange={setStereo}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center' }}>
        <span className="mako-label--regular">Cursor</span>
        <Switch
          aria-label="Cursor"
          offLabel="Initial"
          onLabel="Memory"
          checked={memory}
          onCheckedChange={setMemory}
        />
      </div>
    </Window>
  )
}

function TabsDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <Tabs defaultValue="use">
        <TabsList aria-label="Item tabs">
          <Tab value="use">Use</Tab>
          <Tab value="arrange">Arrange</Tab>
          <Tab value="key">Key Items</Tab>
        </TabsList>
        <TabsPanel value="use">
          <div className="mako-stat-row">
            <span>Hi-Potion</span>
            <span className="mako-num">: 52</span>
          </div>
          <div className="mako-stat-row">
            <span>Phoenix Down</span>
            <span className="mako-num">: 7</span>
          </div>
        </TabsPanel>
        <TabsPanel value="arrange">Sort by Field, Battle, Type, or Name.</TabsPanel>
        <TabsPanel value="key">Huge Materia · Lunar Harp · Keystone</TabsPanel>
      </Tabs>
    </div>
  )
}

function FullMainMenuDemo() {
  const [cmd, setCmd] = React.useState<string | null>('item')
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 780, minHeight: 460 }}>
      <div style={{ paddingTop: 22, paddingRight: 132, paddingBottom: 30 }}>
        <Window style={{ display: 'grid', gap: 18, padding: '14px 44px 18px 18px' }}>
          <CharacterCard
            name="Cloud"
            level={48}
            hp={2345}
            maxHp={2345}
            mp={559}
            maxMp={559}
            expPercent={58}
            limitPercent={26}
            limitLevel={2}
            portrait="/portraits/cloud.png"
          />
          <CharacterCard
            name="Cait Sith"
            level={48}
            hp={2080}
            maxHp={2080}
            mp={590}
            maxMp={590}
            expPercent={86}
            limitPercent={100}
            limitLevel={2}
            portrait="/portraits/cait-sith.png"
          />
          <CharacterCard
            name="Barret"
            level={44}
            hp={2067}
            maxHp={2067}
            mp={458}
            maxMp={458}
            expPercent={72}
            limitPercent={76}
            limitLevel={2}
            portrait="/portraits/barret.png"
          />
        </Window>
      </div>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 174, zIndex: 10 }}>
        <Window compact style={{ paddingLeft: 14 }}>
          <Command aria-label="Main Menu" value={cmd} onValueChange={setCmd}>
            <CommandItem value="item">Item</CommandItem>
            <CommandItem value="magic">Magic</CommandItem>
            <CommandItem value="materia">Materia</CommandItem>
            <CommandItem value="equip">Equip</CommandItem>
            <CommandItem value="status">Status</CommandItem>
            <CommandItem value="config">Config</CommandItem>
            <CommandItem value="save" disabled>
              Save
            </CommandItem>
          </Command>
        </Window>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          zIndex: 12,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
        }}
      >
        <Counter
          style={{ width: 196 }}
          items={[
            { label: 'Time', value: '30:30:46' },
            { label: 'Gil', value: '47957' },
          ]}
        />
        <Window compact style={{ minWidth: 340, marginTop: -2 }}>
          Rocket Launch Pad Area
        </Window>
      </div>
    </div>
  )
}

export const DOCS: DocEntry[] = [
  {
    id: 'alert',
    name: 'Alert',
    category: 'components',
    description: 'Field notification banner with default, warning (yellow), and destructive (red) variants.',
    Preview: AlertDemo,
    code: `import { Alert, AlertTitle, AlertDescription } from '@materia-ui/react'

<Alert>
  <AlertTitle>Item Acquired</AlertTitle>
  <AlertDescription>Received "Sniper CR" !</AlertDescription>
</Alert>`,
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'components',
    description: 'Modal confirmation dialog powered by @ui-sdk/react/alert-dialog with focus trapping and Yes/No hand-cursor actions.',
    Preview: AlertDialogDemo,
    code: `import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent,
  AlertDialogTitle, AlertDialogDescription,
  AlertDialogAction, AlertDialogCancel,
} from '@materia-ui/react'

<AlertDialog>
  <AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
    <AlertDialogDescription>FILE 01 will be replaced.</AlertDialogDescription>
    <AlertDialogAction>Yes</AlertDialogAction>
    <AlertDialogCancel>No</AlertDialogCancel>
  </AlertDialogContent>
</AlertDialog>`,
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'components',
    description: 'Compact bevelled status plaque inspired by FF7 corner screen titles and FILE labels.',
    Preview: BadgeDemo,
    code: `import { Badge } from '@materia-ui/react'

<Badge>Status</Badge>
<Badge variant="cyan">FILE 01</Badge>
<Badge variant="yellow">LIMIT READY</Badge>
<Badge variant="destructive">KO</Badge>`,
  },
  {
    id: 'button',
    name: 'Button',
    category: 'components',
    description: 'Framed bevel button and ghost command action with the pixel-extracted FF7 gloved cursor on hover and focus.',
    Preview: ButtonDemo,
    code: `import { Button } from '@materia-ui/react'

<Button>Confirm</Button>
<Button variant="ghost">Ghost Action</Button>
<Button variant="destructive">Escape</Button>
<Button disabled>Save</Button>`,
  },
  {
    id: 'card',
    name: 'Card',
    category: 'components',
    description: 'Composable full-bleed cylindrical bevel window with Header, Title, Description, Content, and Footer.',
    Preview: CardDemo,
    code: `import { Card, CardHeader, CardTitle, CardContent, CardFooter, Separator } from '@materia-ui/react'

<Card>
  <CardHeader>
    <CardTitle>General Store</CardTitle>
  </CardHeader>
  <Separator />
  <CardContent>Potion · 50G</CardContent>
  <CardFooter>Buy / Sell</CardFooter>
</Card>`,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'components',
    description: 'Accessible @ui-sdk/react/checkbox rendered as a pixel-extracted empty Materia socket that slots in a glowing orb when checked.',
    Preview: CheckboxDemo,
    code: `import { Checkbox } from '@materia-ui/react'

<Checkbox defaultChecked>Link All Materia</Checkbox>`,
  },
  {
    id: 'command',
    name: 'Command',
    category: 'components',
    description: 'Keyboard-first command menu powered by @ui-sdk/react/listbox with overlapping gloved hand cursor.',
    Preview: CommandDemo,
    code: `import { Window, Command, CommandItem } from '@materia-ui/react'

<Window compact>
  <Command aria-label="Main Menu" onValueChange={console.log}>
    <CommandItem value="item">Item</CommandItem>
    <CommandItem value="magic">Magic</CommandItem>
    <CommandItem value="save" disabled>Save</CommandItem>
  </Command>
</Window>`,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'components',
    description: 'Modal dialog (@ui-sdk/react/dialog) plus inline typewriter DialogBox for RPG field speech.',
    Preview: DialogDemo,
    code: `import { DialogBox } from '@materia-ui/react'

<DialogBox
  speaker="Innkeeper"
  text="...Welcome. It's 100 gil a night......"
  typewriter
/>`,
  },
  {
    id: 'input',
    name: 'Input',
    category: 'components',
    description: 'Mirrors FF7 Name Entry: transparent field directly on the window gradient with segmented periwinkle underline dashes.',
    Preview: InputDemo,
    code: `import { Input, Label } from '@materia-ui/react'

<Label htmlFor="hero-name">Please enter a name.</Label>
<Input id="hero-name" defaultValue="Cloud" />`,
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'components',
    description: 'FF7 HP/MP glowing underlines and 3px metallic-cased EXP, Limit, and ATB progress bars (@ui-sdk/react/progress).',
    Preview: ProgressDemo,
    code: `import { Progress, Gauge } from '@materia-ui/react'

<Gauge variant="hp" label="HP" value={2345} max={2345} />
<Progress variant="exp" label="next level" value={68} />
<Progress variant="limit" label="Limit" value={68} />`,
  },
  {
    id: 'radio-group',
    name: 'Radio Group',
    category: 'components',
    description: 'Vertical or horizontal choice list (@ui-sdk/react/radio) with the gloved hand cursor marking the selected choice.',
    Preview: RadioGroupDemo,
    code: `import { RadioGroup, RadioGroupItem } from '@materia-ui/react'

<RadioGroup orientation="horizontal" defaultValue="recommended">
  <RadioGroupItem value="active">Active</RadioGroupItem>
  <RadioGroupItem value="recommended">Recommended</RadioGroupItem>
  <RadioGroupItem value="wait">Wait</RadioGroupItem>
</RadioGroup>`,
  },
  {
    id: 'select',
    name: 'Select',
    category: 'components',
    description: 'Floating overlapping popup menu modeled on FF7 Item Arrange, powered by @ui-sdk/react/select.',
    Preview: SelectDemo,
    code: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@materia-ui/react'

<Select defaultValue="field">
  <SelectTrigger aria-label="Arrange">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="field">Field</SelectItem>
    <SelectItem value="battle">Battle</SelectItem>
    <SelectItem value="type">Type</SelectItem>
  </SelectContent>
</Select>`,
  },
  {
    id: 'separator',
    name: 'Separator',
    category: 'components',
    description: 'Horizontal or vertical metallic silver bevel divider (@ui-sdk/react/separator).',
    Preview: SeparatorDemo,
    code: `import { Separator } from '@materia-ui/react'

<Separator />
<Separator orientation="vertical" />`,
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'components',
    description: 'Config-accurate translucent slate rail with pixel-extracted flush metallic block thumb (@ui-sdk/react/slider).',
    Preview: SliderDemo,
    code: `import { Slider } from '@materia-ui/react'

<Slider
  aria-label="Battle speed"
  minLabel="Fast"
  maxLabel="Slow"
  defaultValue={52}
/>`,
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'components',
    description: 'Config-style binary toggle (Mono / Stereo, Initial / Memory) powered by @ui-sdk/react/switch.',
    Preview: SwitchDemo,
    code: `import { Switch } from '@materia-ui/react'

<Switch
  aria-label="Sound"
  offLabel="Mono"
  onLabel="Stereo"
  defaultChecked
/>`,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'components',
    description: 'Tabbed header bar and panel (@ui-sdk/react/tabs) modeled on FF7 Item / Use / Key Items.',
    Preview: TabsDemo,
    code: `import { Tabs, TabsList, Tab, TabsPanel } from '@materia-ui/react'

<Tabs defaultValue="use">
  <TabsList aria-label="Item tabs">
    <Tab value="use">Use</Tab>
    <Tab value="key">Key Items</Tab>
  </TabsList>
  <TabsPanel value="use">Hi-Potion : 52</TabsPanel>
  <TabsPanel value="key">Lunar Harp</TabsPanel>
</Tabs>`,
  },
  {
    id: 'demo-main-menu',
    name: 'FF7 Main Menu',
    category: 'demos',
    description: 'Full overlapping PlayStation Main Menu composition combining Window, CharacterCard, Gauge, CommandList, and Counter.',
    Preview: FullMainMenuDemo,
    code: `// Composed from Window, CharacterCard, CommandList, and Counter`,
  },
]
