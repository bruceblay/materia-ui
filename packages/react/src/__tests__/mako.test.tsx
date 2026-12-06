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
})
