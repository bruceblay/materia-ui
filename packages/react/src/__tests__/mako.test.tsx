import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  Window,
  Button,
  CommandList,
  CommandItem,
  Gauge,
  Tabs,
  TabsList,
  Tab,
  TabsPanel,
  Slider,
  Switch,
  DialogBox,
  CharacterCard,
  StatTable,
  Counter,
  Banner,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Alert,
  AlertTitle,
  AlertDescription,
  Separator,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Checkbox,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Avatar,
  AvatarFallback,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Textarea,
  Toggle,
  ToggleGroup,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxContent,
  ComboboxItem,
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  Pagination,
  Skeleton,
  Spinner,
  SoundProvider,
  useSound,
  ButtonGroup,
  Calendar,
  Chart,
  DataTable,
  DatePicker,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  InputGroup,
  InputGroupAddon,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  ResizablePanelGroup,
} from '../index'

describe('@mako-ui/react', () => {
  it('renders Window with custom 4-corner gradient CSS variables', () => {
    const { container } = render(
      <Window corners={['#400080', '#200060', '#100040', '#000010']}>
        Custom Corner Window
      </Window>,
    )
    const win = container.firstElementChild as HTMLElement
    expect(win.className).toContain('mako-window')
    expect(win.style.getPropertyValue('--mako-win-tl')).toBe('#400080')
    expect(win.style.getPropertyValue('--mako-win-br')).toBe('#000010')
  })

  it('supports keyboard navigation and selection in CommandList via ui-sdk', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <CommandList aria-label="Main Menu" onValueChange={onSelect}>
        <CommandItem value="item">Item</CommandItem>
        <CommandItem value="magic">Magic</CommandItem>
        <CommandItem value="save" disabled>
          Save
        </CommandItem>
      </CommandList>,
    )

    const itemOpt = screen.getByRole('option', { name: 'Item' })
    const magicOpt = screen.getByRole('option', { name: 'Magic' })
    const saveOpt = screen.getByRole('option', { name: 'Save' })

    expect(saveOpt.getAttribute('aria-disabled')).toBe('true')

    itemOpt.focus()
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(magicOpt)

    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith('magic')
  })

  it('renders Gauge with proper ARIA meter attributes and low-HP warning', () => {
    render(<Gauge variant="hp" label="HP" value={200} max={2000} />)
    const meter = screen.getByRole('meter')
    expect(meter.getAttribute('aria-valuenow')).toBe('200')
    expect(meter.getAttribute('aria-valuemax')).toBe('2000')
    expect(screen.getByText('200/2000').className).toContain('mako-yellow')
  })

  it('switches panels in Tabs with click and keyboard', async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="use">
        <TabsList aria-label="Item actions">
          <Tab value="use">Use</Tab>
          <Tab value="key">Key Items</Tab>
        </TabsList>
        <TabsPanel value="use">Potion x10</TabsPanel>
        <TabsPanel value="key">Lunar Harp</TabsPanel>
      </Tabs>,
    )

    expect(screen.getByText('Potion x10')).toBeTruthy()
    await user.click(screen.getByRole('tab', { name: 'Key Items' }))
    expect(screen.getByText('Lunar Harp')).toBeTruthy()
  })

  it('toggles Switch and adjusts Slider', async () => {
    const user = userEvent.setup()
    const onChecked = vi.fn()
    render(
      <>
        <Switch
          aria-label="Sound"
          offLabel="Mono"
          onLabel="Stereo"
          defaultChecked
          onCheckedChange={onChecked}
        />
        <Slider
          aria-label="Battle speed"
          minLabel="Fast"
          maxLabel="Slow"
          defaultValue={50}
        />
      </>,
    )

    const sw = screen.getByRole('switch', { name: 'Sound' })
    expect(sw.getAttribute('aria-checked')).toBe('true')
    await user.click(sw)
    expect(onChecked).toHaveBeenCalledWith(false)

    const slider = screen.getByRole('slider', { name: 'Battle speed' })
    expect(slider).toBeTruthy()
  })

  it('renders Button, DialogBox, CharacterCard, StatTable, Counter, Banner', () => {
    const onClick = vi.fn()
    render(
      <>
        <Button onClick={onClick}>Confirm</Button>
        <DialogBox speaker="Keeper" text="Welcome. It's 100 credits a night." />
        <CharacterCard
          name="Aether"
          level={48}
          hp={2345}
          maxHp={2345}
          mp={559}
          maxMp={559}
          expPercent={62}
          limitPercent={100}
          limitLevel={2}
        />
        <StatTable rows={[{ label: 'Strength', value: 64, delta: 2 }]} />
        <Counter items={[{ label: 'Time', value: '30:30:46' }]} />
        <Banner>Received "Sniper CR" !</Banner>
      </>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Keeper')).toBeTruthy()
    expect(screen.getByText('Aether')).toBeTruthy()
    expect(screen.getByText('+2')).toBeTruthy()
    expect(screen.getByText('30:30:46')).toBeTruthy()
    expect(screen.getByRole('status').textContent).toContain('Sniper CR')
  })

  it('renders and interacts with the 12 shadcn-style components', async () => {
    const user = userEvent.setup()
    const onCheck = vi.fn()
    const onRadio = vi.fn()
    render(
      <>
        <Card>
          <CardHeader>
            <CardTitle>Store</CardTitle>
            <Badge variant="cyan">47957 G</Badge>
          </CardHeader>
          <Separator />
          <CardContent>
            <Alert variant="warning">
              <AlertTitle>Low HP</AlertTitle>
              <AlertDescription>Heal soon</AlertDescription>
            </Alert>
            <Progress variant="exp" label="EXP" value={50} />
            <Checkbox onCheckedChange={onCheck}>Link All</Checkbox>
            <RadioGroup aria-label="Slot" defaultValue="s1" onValueChange={onRadio}>
              <RadioGroupItem value="s1">SLOT 1</RadioGroupItem>
              <RadioGroupItem value="s2">SLOT 2</RadioGroupItem>
            </RadioGroup>
            <Label htmlFor="nm">Name</Label>
            <Input id="nm" defaultValue="Cloud" />
            <Select defaultValue="field">
              <SelectTrigger aria-label="Arrange">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="field">Field</SelectItem>
                <SelectItem value="battle">Battle</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </>,
    )

    expect(screen.getByRole('alert')).toBeTruthy()
    expect(screen.getByRole('progressbar')).toBeTruthy()
    expect(screen.getByRole('separator')).toBeTruthy()
    expect(screen.getByLabelText('Name')).toBeTruthy()

    await user.click(screen.getByRole('checkbox', { name: 'Link All' }))
    expect(onCheck).toHaveBeenCalledWith(true)

    await user.click(screen.getByRole('radio', { name: 'SLOT 2' }))
    expect(onRadio).toHaveBeenCalledWith('s2')
  })

  it('renders and interacts with batch 2 components (Accordion, Avatar, Breadcrumb, Table, Textarea, Toggle)', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(
      <>
        <Accordion defaultValue={['wep']}>
          <AccordionItem value="wep">
            <AccordionTrigger>Weapons</AccordionTrigger>
            <AccordionContent>Buster Sword</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Avatar>
          <AvatarFallback>CL</AvatarFallback>
        </Avatar>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Equip</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Potion</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Textarea aria-label="Note" defaultValue="Midgar" />
        <ToggleGroup aria-label="Modes" onValueChange={onToggle}>
          <Toggle value="attack">attack</Toggle>
        </ToggleGroup>
      </>,
    )

    expect(screen.getByText('Buster Sword')).toBeTruthy()
    expect(screen.getByText('CL')).toBeTruthy()
    expect(screen.getByText('Equip')).toBeTruthy()
    expect(screen.getByText('Potion')).toBeTruthy()
    expect(screen.getByLabelText('Note')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'attack' }))
    expect(onToggle).toHaveBeenCalledWith(['attack'])
  })

  it('opens DropdownMenu with DropdownMenuLabel without crashing', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(
      <DropdownMenu onAction={onAction}>
        <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Sort By</DropdownMenuLabel>
          <DropdownMenuItem value="Field">Field</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    await user.click(screen.getByRole('button', { name: 'Arrange' }))
    expect(screen.getByText('Sort By')).toBeTruthy()
    await user.click(screen.getByRole('menuitem', { name: 'Field' }))
    expect(onAction).toHaveBeenCalledWith('Field')
  })

  it('renders and interacts with batch 3 components (Collapsible, Combobox, ContextMenu, Drawer, HoverCard, InputOTP, Menubar, Pagination, Skeleton, Spinner)', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    const onMenuAction = vi.fn()
    const onContextAction = vi.fn()

    render(
      <>
        <Collapsible>
          <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
          <CollapsibleContent>Buster Sword</CollapsibleContent>
        </Collapsible>

        <Combobox defaultValue="Fire">
          <ComboboxLabel>Equip Materia</ComboboxLabel>
          <ComboboxInput placeholder="Search..." />
          <ComboboxContent>
            <ComboboxItem value="Fire">Fire</ComboboxItem>
            <ComboboxItem value="Ice">Ice</ComboboxItem>
          </ComboboxContent>
        </Combobox>

        <ContextMenu onAction={onContextAction}>
          <ContextMenuTrigger>Weapon Target</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem value="Equip">Equip</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>

        <Drawer side="right">
          <DrawerTrigger>Open Drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerTitle>Active Party</DrawerTitle>
            <DrawerDescription>Cloud LV 36</DrawerDescription>
            <DrawerClose>Close</DrawerClose>
          </DrawerContent>
        </Drawer>

        <HoverCard>
          <HoverCardTrigger href="#sword">Buster Link</HoverCardTrigger>
          <HoverCardContent>ATK +18</HoverCardContent>
        </HoverCard>

        <InputOTP maxLength={4} defaultValue="77" aria-label="Reactor Code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>

        <Menubar aria-label="Main bar">
          <MenubarMenu onAction={onMenuAction}>
            <MenubarTrigger>Item</MenubarTrigger>
            <MenubarContent>
              <MenubarItem value="Use">Use</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>

        <Pagination pageCount={5} defaultPage={1} onPageChange={onPageChange} />
        <Skeleton width={80} height={20} data-testid="skel" />
        <Spinner label="Loading save" />
      </>,
    )

    // Collapsible toggles open
    await user.click(screen.getByRole('button', { name: 'Equipment Details' }))
    expect(screen.getByText('Buster Sword')).toBeTruthy()

    // Combobox renders input
    expect(screen.getByLabelText('Equip Materia')).toBeTruthy()

    // ContextMenu opens on right-click and fires action
    fireEvent.contextMenu(screen.getByText('Weapon Target'))
    await user.click(screen.getByRole('menuitem', { name: 'Equip' }))
    expect(onContextAction).toHaveBeenCalledWith('Equip')

    // Drawer opens and displays title
    await user.click(screen.getByRole('button', { name: 'Open Drawer' }))
    expect(screen.getByText('Active Party')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Close' }))

    // HoverCard trigger present
    expect(screen.getByText('Buster Link')).toBeTruthy()

    // InputOTP renders accessible input
    expect(screen.getByLabelText('Reactor Code')).toBeTruthy()

    // Menubar opens menu and fires action
    await user.click(screen.getByRole('menuitem', { name: 'Item' }))
    await user.click(screen.getByRole('menuitem', { name: 'Use' }))
    expect(onMenuAction).toHaveBeenCalledWith('Use')

    // Pagination advances page
    await user.click(screen.getByRole('button', { name: /Next/i }))
    expect(onPageChange).toHaveBeenCalledWith(2)

    // Skeleton and Spinner render
    expect(screen.getByTestId('skel')).toBeTruthy()
    expect(screen.getByRole('status', { name: 'Loading save' })).toBeTruthy()
  })

  it('toggles SoundProvider state and safely invokes play() in headless environments', async () => {
    const user = userEvent.setup()
    function SoundHarness() {
      const { enabled, setEnabled, play } = useSound()
      return (
        <div>
          <span data-testid="sfx-state">{enabled ? 'on' : 'off'}</span>
          <button type="button" onClick={() => setEnabled(!enabled)}>
            Toggle SFX
          </button>
          <button type="button" onClick={() => play('confirm')}>
            Play Confirm
          </button>
        </div>
      )
    }

    render(
      <SoundProvider defaultEnabled>
        <SoundHarness />
      </SoundProvider>,
    )

    expect(screen.getByTestId('sfx-state').textContent).toBe('on')
    await user.click(screen.getByRole('button', { name: 'Play Confirm' }))
    await user.click(screen.getByRole('button', { name: 'Toggle SFX' }))
    expect(screen.getByTestId('sfx-state').textContent).toBe('off')
  })

  it('renders and interacts with batch 4 components (ButtonGroup, Calendar, Chart, DataTable, DatePicker, Field, InputGroup, NavigationMenu, Resizable)', async () => {
    const user = userEvent.setup()
    const onSelectDate = vi.fn()

    render(
      <>
        <ButtonGroup>
          <Button>Attack</Button>
          <Button>Magic</Button>
        </ButtonGroup>

        <Calendar defaultMonth={new Date(1997, 0, 1)} onSelect={onSelectDate} />

        <Chart
          title="Stats"
          data={[
            { label: 'HP', value: 80, variant: 'hp' },
            { label: 'LIMIT', value: 100, variant: 'limit' },
          ]}
        />

        <DataTable
          columns={[
            { key: 'name', header: 'Item', sortable: true },
            { key: 'price', header: 'Gil', sortable: true },
          ]}
          data={[
            { name: 'Potion', price: 50 },
            { name: 'Elixir', price: 9999 },
          ]}
          filterKey="name"
          filterPlaceholder="Search bag..."
        />

        <DatePicker placeholder="Mission date" />

        <Field>
          <FieldLabel htmlFor="f1">Hero</FieldLabel>
          <InputGroup>
            <InputGroupAddon>LV</InputGroupAddon>
            <Input id="f1" defaultValue="36" />
          </InputGroup>
          <FieldDescription>Current level</FieldDescription>
          <FieldError>Max level reached</FieldError>
        </Field>

        <NavigationMenu>
          <NavigationMenuItem value="party">
            <NavigationMenuTrigger>Party</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#status">Status</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenu>

        <ResizablePanelGroup defaultSplit={40}>
          <div>Left Pane</div>
          <div>Right Pane</div>
        </ResizablePanelGroup>
      </>,
    )

    expect(screen.getByRole('group')).toBeTruthy()

    // Calendar selects day 31
    await user.click(screen.getByRole('button', { name: /Jan 31 1997/i }))
    expect(onSelectDate).toHaveBeenCalledTimes(1)

    // Chart renders vertical meter gauges
    expect(screen.getByRole('meter', { name: 'HP' })).toBeTruthy()
    expect(screen.getByRole('meter', { name: 'LIMIT' })).toBeTruthy()

    // DataTable filters rows
    await user.type(screen.getByLabelText('Search bag...'), 'Elixir')
    expect(screen.getByText('Elixir')).toBeTruthy()
    expect(screen.queryByText('Potion')).toBeNull()

    // DatePicker trigger present
    expect(screen.getByRole('button', { name: 'Mission date' })).toBeTruthy()

    // Field & InputGroup render
    expect(screen.getByLabelText('Hero')).toBeTruthy()
    expect(screen.getByText('Max level reached')).toBeTruthy()

    // NavigationMenu opens dropdown
    await user.click(screen.getByRole('button', { name: 'Party' }))
    expect(screen.getByText('Status')).toBeTruthy()

    // Resizable renders separator handle and both panes
    expect(screen.getByRole('separator', { name: 'Resize panels' })).toBeTruthy()
    expect(screen.getByText('Left Pane')).toBeTruthy()
    expect(screen.getByText('Right Pane')).toBeTruthy()
  })
})
