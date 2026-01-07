import { Search } from 'lucide-react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'

export function SearchForm() {
  return (
    <form>
      <InputGroup>
        <InputGroupInput placeholder="e.g. DJ di Surabaya" />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
