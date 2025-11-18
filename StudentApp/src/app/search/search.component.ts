import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  @Output() searchTerm=new EventEmitter<string>();
  value:string='';
  onSearch() {
    this.searchTerm.emit(this.value);
  }


}
