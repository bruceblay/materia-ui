import * as React from 'react'
import {
  Button,
  ButtonGroup,
  Calendar,
  Chart,
  Command,
  CommandItem,
  DataTable,
  DatePicker,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  ResizablePanelGroup,
  Window,
  type ChartDatum,
  type DataTableColumn,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

function ButtonGroupDemo() {
  const [selected, setSelected] = React.useState('Attack')
  return (
    <div style={{ display: 'grid', gap: 16, placeItems: 'center' }}>
      <ButtonGroup>
        <Button onClick={() => setSelected('Attack')}>Attack</Button>
        <Button onClick={() => setSelected('Magic')}>Magic</Button>
        <Button onClick={() => setSelected('Item')}>Item</Button>
      </ButtonGroup>
      <span className="mako-muted">Last pressed: {selected}</span>
    </div>
  )
}

function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date())
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center', width: '100%' }}>
      <Calendar selected={date} onSelect={setDate} />
      <span className="mako-muted">
        Selected:{' '}
        {date
          ? date.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'None'}
      </span>
    </div>
  )
}

const PARTY_CHART_DATA: ChartDatum[] = [
  { label: 'HP', value: 84, max: 100, variant: 'hp', valueText: '2345' },
  { label: 'MP', value: 68, max: 100, variant: 'mp', valueText: '559' },
  { label: 'EXP', value: 76, max: 100, variant: 'exp', valueText: '76%' },
  { label: 'LIMIT', value: 100, max: 100, variant: 'limit', valueText: 'MAX' },
  { label: 'TIME', value: 92, max: 100, variant: 'atb', valueText: '92%' },
]

const MATERIA_CHART_DATA: ChartDatum[] = [
  { label: 'Fire', value: 100, max: 100, variant: 'limit', valueText: 'MSTR' },
  { label: 'Ice', value: 64, max: 100, variant: 'hp', valueText: 'LV 2' },
  { label: 'Restore', value: 88, max: 100, variant: 'mp', valueText: 'LV 3' },
  { label: 'All', value: 45, max: 100, variant: 'exp', valueText: 'LV 2' },
  { label: 'Bolt', value: 78, max: 100, variant: 'atb', valueText: 'LV 3' },
]

function ChartDemo() {
  const [mode, setMode] = React.useState<'party' | 'materia'>('party')
  return (
    <div style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 480 }}>
      <ButtonGroup>
        <Button onClick={() => setMode('party')}>Battle Stats</Button>
        <Button onClick={() => setMode('materia')}>Materia Growth</Button>
      </ButtonGroup>
      <Chart
        title={mode === 'party' ? 'Cloud · Battle Gauges' : 'Equipped Materia AP'}
        data={mode === 'party' ? PARTY_CHART_DATA : MATERIA_CHART_DATA}
      />
    </div>
  )
}

interface InventoryItem extends Record<string, unknown> {
  name: string
  category: string
  price: number
  qty: number
}

const INVENTORY_ROWS: InventoryItem[] = [
  { name: 'Buster Sword', category: 'Weapon', price: 1500, qty: 1 },
  { name: 'Hardedge', category: 'Weapon', price: 3200, qty: 1 },
  { name: 'Gatling Gun', category: 'Weapon', price: 1400, qty: 1 },
  { name: 'Force Stealer', category: 'Weapon', price: 2200, qty: 1 },
  { name: 'Hi-Potion', category: 'Item', price: 300, qty: 52 },
  { name: 'Phoenix Down', category: 'Item', price: 300, qty: 18 },
  { name: 'Ether', category: 'Item', price: 1500, qty: 12 },
  { name: 'Elixir', category: 'Item', price: 9999, qty: 4 },
]

const INVENTORY_COLS: DataTableColumn<InventoryItem>[] = [
  { key: 'name', header: 'Item', sortable: true },
  { key: 'category', header: 'Type', sortable: true },
  {
    key: 'price',
    header: 'Gil',
    sortable: true,
    align: 'right',
    render: (row) => <span>{row.price}</span>,
  },
  {
    key: 'qty',
    header: 'Qty',
    sortable: true,
    align: 'right',
    render: (row) => <span>{row.qty}</span>,
  },
]

function DataTableDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 580 }}>
      <DataTable
        columns={INVENTORY_COLS}
        data={INVENTORY_ROWS}
        filterKey="name"
        filterPlaceholder="Filter items..."
        pageSize={4}
      />
    </div>
  )
}

function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(1997, 0, 31))
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <DatePicker value={date} onValueChange={setDate} />
      <span className="mako-muted">
        Mission Date: {date ? date.toDateString() : 'Unset'}
      </span>
    </div>
  )
}

function FieldDemo() {
  const [name, setName] = React.useState('Cloud')
  const [gil, setGil] = React.useState('99999')
  const tooHigh = Number(gil) > 47957
  return (
    <Window style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 18 }}>
      <Field>
        <FieldLabel htmlFor="field-name">Character Name</FieldLabel>
        <Input
          id="field-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <FieldDescription>Displayed in battle and menu screens.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel htmlFor="field-gil">Shop Bid (Gil)</FieldLabel>
        <Input
          id="field-gil"
          value={gil}
          onChange={(e) => setGil(e.target.value)}
        />
        {tooHigh ? (
          <FieldError>Insufficient Gil (Available: 47957 G).</FieldError>
        ) : (
          <FieldDescription>Within available party Gil.</FieldDescription>
        )}
      </Field>
    </Window>
  )
}

function InputGroupDemo() {
  const [amount, setAmount] = React.useState('1500')
  return (
    <Window style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 14 }}>
      <FieldLabel htmlFor="ig-gil">Wager Amount</FieldLabel>
      <InputGroup>
        <InputGroupAddon>GIL</InputGroupAddon>
        <Input
          id="ig-gil"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button size="sm" onClick={() => setAmount('9999')}>
          Max
        </Button>
      </InputGroup>
    </Window>
  )
}

function NavigationMenuDemo() {
  const [dest, setDest] = React.useState('Select a destination')
  return (
    <div
      style={{
        display: 'grid',
        gap: 12,
        placeItems: 'center',
        alignContent: 'start',
        minHeight: 260,
        paddingTop: 8,
      }}
    >
      <NavigationMenu>
        <NavigationMenuItem value="party">
          <NavigationMenuTrigger>Party</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <NavigationMenuLink
                href="#status"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('Party -> Status')
                }}
              >
                <span>Status</span>
                <span className="mako-muted">Inspect HP, MP, and Limit level</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#materia"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('Party -> Materia')
                }}
              >
                <span>Materia</span>
                <span className="mako-muted">Link Magic, Support, and Summons</span>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="world">
          <NavigationMenuTrigger>Locations</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <NavigationMenuLink
                href="#midgar"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('Locations -> Midgar')
                }}
              >
                <span>Midgar</span>
                <span className="mako-muted">Sector 7 Slums & Shinra HQ</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#gold-saucer"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('Locations -> Gold Saucer')
                }}
              >
                <span>Gold Saucer</span>
                <span className="mako-muted">Battle Square & Chocobo Racing</span>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenu>
      <span className="mako-muted">{dest}</span>
    </div>
  )
}

function ResizableDemo() {
  const [selected, setSelected] = React.useState<string>('Buster Sword')
  const details: Record<string, { stats: string; notes: string }> = {
    'Buster Sword': {
      stats: 'ATK +18 · 2 Linked Slots · Growth: Normal',
      notes: 'Cloud\'s starting broadsword. Balanced early-game Materia pairing.',
    },
    Hardedge: {
      stats: 'ATK +32 · 4 Slots (1 Linked) · Growth: Normal',
      notes: 'Stolen from SOLDIER:3rd in Shinra HQ. High physical attack.',
    },
    'Force Stealer': {
      stats: 'ATK +36 · 3 Unlinked Slots · Growth: Double',
      notes: 'Doubles AP earned by equipped Materia after every battle.',
    },
  }
  return (
    <ResizablePanelGroup
      direction="vertical"
      defaultSplit={62}
      bareFirst
      style={{ width: '100%', maxWidth: 600, height: 320 }}
    >
      <ResizablePanelGroup
        direction="horizontal"
        defaultSplit={42}
        style={{ width: '100%', height: '100%', minHeight: 0 }}
      >
        <Command
          aria-label="Weapons"
          value={selected}
          onValueChange={(v) => {
            if (v) setSelected(v)
          }}
        >
          <CommandItem value="Buster Sword">Buster Sword</CommandItem>
          <CommandItem value="Hardedge">Hardedge</CommandItem>
          <CommandItem value="Force Stealer">Force Stealer</CommandItem>
        </Command>
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ color: 'var(--mako-ink-label)' }}>{selected}</div>
          <div>{details[selected].stats}</div>
        </div>
      </ResizablePanelGroup>

      <div style={{ display: 'grid', gap: 4 }}>
        <div style={{ color: 'var(--mako-ink-label)' }}>Description</div>
        <div>{details[selected].notes}</div>
        <div className="mako-muted">
          Drag the vertical or horizontal metallic seams to resize.
        </div>
      </div>
    </ResizablePanelGroup>
  )
}

export const BATCH4_DOCS: DocEntry[] = [
  {
    id: 'button-group',
    name: 'Button Group',
    category: 'components',
    description:
      'Joined horizontal or vertical FF7 bevel button group with shared metallic borders.',
    Preview: ButtonGroupDemo,
    code: `import { Button, ButtonGroup } from '@bruceblay/materia-ui'

<ButtonGroup>
  <Button>Attack</Button>
  <Button>Magic</Button>
  <Button>Item</Button>
</ButtonGroup>`,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    category: 'components',
    description:
      'FF7 month grid calendar with pixel-crisp month navigation, Silkscreen weekday headers, cyan today underline, and SFX.',
    Preview: CalendarDemo,
    code: `import { Calendar } from '@bruceblay/materia-ui'

<Calendar selected={date} onSelect={setDate} />`,
  },
  {
    id: 'chart',
    name: 'Chart',
    category: 'components',
    description:
      'Vertical bar chart reusing FF7 metallic-bevel gauges (HP, MP, EXP, pulsing Limit, ATB) with tabular value readouts.',
    Preview: ChartDemo,
    code: `import { Chart } from '@bruceblay/materia-ui'

<Chart
  title="Cloud · Battle Gauges"
  data={[
    { label: 'HP', value: 84, variant: 'hp', valueText: '2345' },
    { label: 'MP', value: 68, variant: 'mp', valueText: '559' },
    { label: 'LIMIT', value: 100, variant: 'limit', valueText: 'MAX' },
  ]}
/>`,
  },
  {
    id: 'data-table',
    name: 'Data Table',
    category: 'components',
    description:
      'Sortable, searchable, paginated FF7 data table composing Window, Input, Table, and Pagination.',
    Preview: DataTableDemo,
    code: `import { DataTable } from '@bruceblay/materia-ui'

<DataTable
  columns={[
    { key: 'name', header: 'Item', sortable: true },
    { key: 'price', header: 'Gil', sortable: true, align: 'right' },
  ]}
  data={rows}
  filterKey="name"
  pageSize={4}
/>`,
  },
  {
    id: 'date-picker',
    name: 'Date Picker',
    category: 'components',
    description:
      'Popover date picker pairing an FF7 trigger button with the Calendar grid and sound effects.',
    Preview: DatePickerDemo,
    code: `import { DatePicker } from '@bruceblay/materia-ui'

<DatePicker value={date} onValueChange={setDate} />`,
  },
  {
    id: 'field',
    name: 'Field',
    category: 'components',
    description:
      'Accessible form field wrapper combining FieldLabel, control, FieldDescription, and FF7 red FieldError alerts.',
    Preview: FieldDemo,
    code: `import { Field, FieldLabel, FieldDescription, FieldError, Input } from '@bruceblay/materia-ui'

<Field>
  <FieldLabel htmlFor="name">Character Name</FieldLabel>
  <Input id="name" defaultValue="Cloud" />
  <FieldDescription>Displayed in battle menus.</FieldDescription>
</Field>`,
  },
  {
    id: 'input-group',
    name: 'Input Group',
    category: 'components',
    description:
      'Name Entry underline input paired with prefix/suffix text addons and action buttons.',
    Preview: InputGroupDemo,
    code: `import { InputGroup, InputGroupAddon, Input, Button } from '@bruceblay/materia-ui'

<InputGroup>
  <InputGroupAddon>GIL</InputGroupAddon>
  <Input defaultValue="1500" />
  <Button size="sm">Max</Button>
</InputGroup>`,
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    category: 'components',
    description:
      'Top FF7 command navigation bar with rich dropdown panels, straddling pixel hand cursors, and Escape dismiss.',
    Preview: NavigationMenuDemo,
    code: `import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from '@bruceblay/materia-ui'

<NavigationMenu>
  <NavigationMenuItem value="party">
    <NavigationMenuTrigger>Party</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="#status">Status</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
</NavigationMenu>`,
  },
  {
    id: 'resizable',
    name: 'Resizable',
    category: 'components',
    description:
      'Nestable horizontal and vertical FF7 split-pane layout with a draggable 10px double-ridge metallic seam and keyboard arrow resizing.',
    Preview: ResizableDemo,
    code: `import { ResizablePanelGroup } from '@bruceblay/materia-ui'

<ResizablePanelGroup defaultSplit={42}>
  <div>Left pane</div>
  <div>Right pane</div>
</ResizablePanelGroup>`,
  },
]
